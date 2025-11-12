from fastapi import FastAPI, APIRouter, HTTPException, WebSocket, WebSocketDisconnect
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, field_validator, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import re
import asyncio
from telegram import Bot
from telegram.error import TelegramError


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# WebSocket connection manager
class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except:
                pass

manager = ConnectionManager()

# Models
class Application(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str = Field(..., min_length=1, max_length=200)
    phone: Optional[str] = None
    email: Optional[EmailStr] = None
    message: Optional[str] = Field(None, max_length=2000)
    consent: bool = True
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    
    @field_validator('phone')
    @classmethod
    def validate_phone(cls, v):
        if v:
            # Remove all non-digit characters
            phone_digits = re.sub(r'\D', '', v)
            if len(phone_digits) < 10 or len(phone_digits) > 15:
                raise ValueError('Номер телефону повинен містити від 10 до 15 цифр')
        return v
    
    @field_validator('email', 'phone')
    @classmethod
    def check_contact(cls, v, info):
        # At least one of email or phone must be provided
        if not v and info.field_name == 'phone':
            # Check if email will be provided
            pass
        return v

class ApplicationCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=200)
    phone: Optional[str] = None
    email: Optional[EmailStr] = None
    message: Optional[str] = Field(None, max_length=2000)
    consent: bool = True
    
    @field_validator('phone')
    @classmethod
    def validate_phone(cls, v):
        if v:
            phone_digits = re.sub(r'\D', '', v)
            if len(phone_digits) < 10 or len(phone_digits) > 15:
                raise ValueError('Номер телефону повинен містити від 10 до 15 цифр')
        return v
    
    def model_post_init(self, __context):
        # Ensure at least one contact method is provided
        if not self.phone and not self.email:
            raise ValueError('Необхідно вказати телефон або email')

class TelegramSettings(BaseModel):
    bot_token: Optional[str] = None
    chat_id: Optional[str] = None

# Helper functions
async def send_to_telegram(application: Application):
    """Send application to Telegram bot"""
    try:
        # Get Telegram settings from database
        settings = await db.telegram_settings.find_one({})
        
        if not settings or not settings.get('bot_token') or not settings.get('chat_id'):
            logging.warning("Telegram settings not configured")
            return False
        
        bot = Bot(token=settings['bot_token'])
        
        # Format message
        message_text = f"🆕 Нова заявка\n\n"
        message_text += f"👤 Ім'я: {application.name}\n"
        if application.phone:
            message_text += f"📞 Телефон: {application.phone}\n"
        if application.email:
            message_text += f"📧 Email: {application.email}\n"
        if application.message:
            message_text += f"💬 Повідомлення: {application.message}\n"
        message_text += f"🕒 Час: {application.timestamp.strftime('%Y-%m-%d %H:%M:%S')}"
        
        await bot.send_message(chat_id=settings['chat_id'], text=message_text)
        logging.info(f"Application sent to Telegram: {application.id}")
        return True
    except TelegramError as e:
        logging.error(f"Telegram error: {str(e)}")
        return False
    except Exception as e:
        logging.error(f"Error sending to Telegram: {str(e)}")
        return False

# Routes
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/applications", response_model=Application)
async def create_application(input: ApplicationCreate):
    """Create new application"""
    try:
        application_obj = Application(**input.model_dump())
        
        # Convert to dict and serialize datetime to ISO string for MongoDB
        doc = application_obj.model_dump()
        doc['timestamp'] = doc['timestamp'].isoformat()
        
        # Save to database
        await db.applications.insert_one(doc)
        
        # Send to Telegram (non-blocking)
        asyncio.create_task(send_to_telegram(application_obj))
        
        # Broadcast to WebSocket clients
        await manager.broadcast({
            "type": "new_application",
            "data": doc
        })
        
        return application_obj
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logging.error(f"Error creating application: {str(e)}")
        raise HTTPException(status_code=500, detail="Помилка при створенні заявки")

@api_router.get("/applications", response_model=List[Application])
async def get_applications():
    """Get all applications"""
    try:
        applications = await db.applications.find({}, {"_id": 0}).sort("timestamp", -1).to_list(1000)
        
        # Convert ISO string timestamps back to datetime objects
        for app in applications:
            if isinstance(app['timestamp'], str):
                app['timestamp'] = datetime.fromisoformat(app['timestamp'])
        
        return applications
    except Exception as e:
        logging.error(f"Error getting applications: {str(e)}")
        raise HTTPException(status_code=500, detail="Помилка при отриманні заявок")

@api_router.post("/settings/telegram")
async def save_telegram_settings(settings: TelegramSettings):
    """Save Telegram bot settings"""
    try:
        # Delete existing settings and insert new one
        await db.telegram_settings.delete_many({})
        
        settings_dict = settings.model_dump()
        await db.telegram_settings.insert_one(settings_dict)
        
        return {"message": "Налаштування збережено"}
    except Exception as e:
        logging.error(f"Error saving Telegram settings: {str(e)}")
        raise HTTPException(status_code=500, detail="Помилка при збереженні налаштувань")

@api_router.get("/settings/telegram", response_model=TelegramSettings)
async def get_telegram_settings():
    """Get Telegram bot settings (without sensitive data for public access)"""
    try:
        settings = await db.telegram_settings.find_one({}, {"_id": 0})
        
        if not settings:
            return TelegramSettings()
        
        # Return only status, not actual tokens
        return TelegramSettings(
            bot_token="***" if settings.get('bot_token') else None,
            chat_id="***" if settings.get('chat_id') else None
        )
    except Exception as e:
        logging.error(f"Error getting Telegram settings: {str(e)}")
        raise HTTPException(status_code=500, detail="Помилка при отриманні налаштувань")

# WebSocket endpoint
@app.websocket("/ws/applications")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            # Keep connection alive
            await websocket.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(websocket)

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()