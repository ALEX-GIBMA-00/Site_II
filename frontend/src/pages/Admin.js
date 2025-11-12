import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Settings, RefreshCw, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const WS_URL = BACKEND_URL.replace('https://', 'wss://').replace('http://', 'ws://');

export default function Admin() {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [telegramSettings, setTelegramSettings] = useState({
    bot_token: '',
    chat_id: '',
  });
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [ws, setWs] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  const fetchApplications = useCallback(async () => {
    try {
      const response = await axios.get(`${API}/applications`);
      setApplications(response.data);
    } catch (error) {
      toast.error('Помилка при завантаженні заявок');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const connectWebSocket = useCallback(() => {
    const websocket = new WebSocket(`${WS_URL}/ws/applications`);

    websocket.onopen = () => {
      setIsConnected(true);
      console.log('WebSocket connected');
    };

    websocket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'new_application') {
        // Add new application to the top of the list
        setApplications((prev) => [data.data, ...prev]);
        toast.success('Нова заявка!');
      }
    };

    websocket.onerror = (error) => {
      console.error('WebSocket error:', error);
      setIsConnected(false);
    };

    websocket.onclose = () => {
      setIsConnected(false);
      console.log('WebSocket disconnected');
      // Reconnect after 5 seconds
      setTimeout(() => {
        connectWebSocket();
      }, 5000);
    };

    setWs(websocket);
  }, [WS_URL]);

  useEffect(() => {
    fetchApplications();
    connectWebSocket();

    return () => {
      if (ws) {
        ws.close();
      }
    };
  }, []);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setIsSavingSettings(true);

    try {
      await axios.post(`${API}/settings/telegram`, telegramSettings);
      toast.success('Налаштування збережено');
      setShowSettings(false);
    } catch (error) {
      toast.error('Помилка при збереженні налаштувань');
    } finally {
      setIsSavingSettings(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('uk-UA', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 py-8" data-testid="admin-page">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-2" data-testid="admin-title">
              Адмін-панель
            </h1>
            <div className="flex items-center space-x-2 text-sm text-slate-400">
              <span data-testid="connection-status">
                {isConnected ? (
                  <span className="flex items-center text-green-400">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Підключено
                  </span>
                ) : (
                  <span className="flex items-center text-red-400">
                    <XCircle className="w-4 h-4 mr-1" />
                    Відключено
                  </span>
                )}
              </span>
            </div>
          </div>
          <div className="flex space-x-4">
            <Button
              onClick={fetchApplications}
              data-testid="refresh-button"
              variant="outline"
              className="glass-effect border-cyan-400 text-cyan-400 hover:bg-cyan-400/10"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Оновити
            </Button>
            <Button
              onClick={() => setShowSettings(!showSettings)}
              data-testid="settings-button"
              className="btn-primary bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white"
            >
              <Settings className="w-4 h-4 mr-2" />
              Налаштування
            </Button>
          </div>
        </div>

        {/* Settings Form */}
        {showSettings && (
          <div className="glass-effect glow-border rounded-xl p-6 mb-8" data-testid="settings-form">
            <h2 className="text-xl font-bold text-white mb-4">
              Налаштування Telegram Bot
            </h2>
            <form onSubmit={handleSaveSettings} className="space-y-4">
              <div>
                <Label htmlFor="bot_token" className="text-slate-300">
                  Bot Token
                </Label>
                <Input
                  id="bot_token"
                  data-testid="telegram-bot-token-input"
                  value={telegramSettings.bot_token}
                  onChange={(e) =>
                    setTelegramSettings({ ...telegramSettings, bot_token: e.target.value })
                  }
                  className="bg-slate-900 border-slate-700 text-white mt-1"
                  placeholder="1234567890:ABCdefGHIjklMNOpqrsTUVwxyz"
                />
                <p className="text-xs text-slate-500 mt-1">
                  Отримайте у @BotFather в Telegram
                </p>
              </div>
              <div>
                <Label htmlFor="chat_id" className="text-slate-300">
                  Chat ID
                </Label>
                <Input
                  id="chat_id"
                  data-testid="telegram-chat-id-input"
                  value={telegramSettings.chat_id}
                  onChange={(e) =>
                    setTelegramSettings({ ...telegramSettings, chat_id: e.target.value })
                  }
                  className="bg-slate-900 border-slate-700 text-white mt-1"
                  placeholder="-1001234567890"
                />
                <p className="text-xs text-slate-500 mt-1">
                  ID чату або групи для отримання сповіщень
                </p>
              </div>
              <div className="flex space-x-4">
                <Button
                  type="submit"
                  data-testid="save-settings-button"
                  disabled={isSavingSettings}
                  className="btn-primary bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white"
                >
                  {isSavingSettings ? 'Збереження...' : 'Зберегти'}
                </Button>
                <Button
                  type="button"
                  data-testid="cancel-settings-button"
                  onClick={() => setShowSettings(false)}
                  variant="outline"
                  className="glass-effect border-slate-700 text-slate-300"
                >
                  Скасувати
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Applications List */}
        <div className="space-y-4" data-testid="applications-list">
          <h2 className="text-xl font-bold text-white mb-4">
            Заявки ({applications.length})
          </h2>

          {isLoading ? (
            <div className="text-center py-12 text-slate-400" data-testid="loading-state">
              Завантаження...
            </div>
          ) : applications.length === 0 ? (
            <div className="glass-effect rounded-xl p-12 text-center" data-testid="empty-state">
              <p className="text-slate-400">Поки немає заявок</p>
            </div>
          ) : (
            applications.map((app) => (
              <div
                key={app.id}
                data-testid={`application-card-${app.id}`}
                className="glass-effect glow-border rounded-xl p-6 hover:transform hover:scale-[1.01] transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-white font-bold">
                        {app.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white" data-testid="application-name">
                          {app.name}
                        </h3>
                        <p className="text-sm text-slate-400" data-testid="application-date">
                          {formatDate(app.timestamp)}
                        </p>
                      </div>
                    </div>
                    <div className="space-y-2 ml-13">
                      {app.phone && (
                        <p className="text-slate-300" data-testid="application-phone">
                          <span className="text-cyan-400">Телефон:</span> {app.phone}
                        </p>
                      )}
                      {app.email && (
                        <p className="text-slate-300" data-testid="application-email">
                          <span className="text-cyan-400">Email:</span> {app.email}
                        </p>
                      )}
                      {app.message && (
                        <p className="text-slate-300" data-testid="application-message">
                          <span className="text-cyan-400">Повідомлення:</span> {app.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}