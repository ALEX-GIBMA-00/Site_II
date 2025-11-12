import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';
// InputMask removed due to React 19 compatibility

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function ApplicationModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    consent: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Вкажіть ваше ім'я";
    }

    if (!formData.phone.trim() && !formData.email.trim()) {
      newErrors.contact = 'Вкажіть телефон або email';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Некоректний email';
    }

    if (!formData.consent) {
      newErrors.consent = 'Потрібна згода на обробку даних';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await axios.post(`${API}/applications`, formData);
      setIsSuccess(true);
      toast.success('Заявку успішно відправлено!');
      
      // Reset form after delay
      setTimeout(() => {
        handleClose();
      }, 2000);
    } catch (error) {
      toast.error(
        error.response?.data?.detail || 'Помилка при відправці заявки'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      message: '',
      consent: false,
    });
    setErrors({});
    setIsSuccess(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md glass-effect border-slate-700" data-testid="application-modal">
        <DialogHeader>
          <DialogTitle className="text-2xl gradient-text">
            Залишити заявку
          </DialogTitle>
          <DialogDescription className="text-slate-400">
            Заповніть форму, і ми зв'яжемося з вами найближчим часом
          </DialogDescription>
        </DialogHeader>

        {isSuccess ? (
          <div className="py-8 text-center" data-testid="success-message">
            <CheckCircle2 className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              Дякуємо!
            </h3>
            <p className="text-slate-400">
              Вашу заявку отримано. Ми зв'яжемося з вами найближчим часом.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" data-testid="application-form">
            {/* Name */}
            <div>
              <Label htmlFor="name" className="text-slate-300">
                Ім'я *
              </Label>
              <Input
                id="name"
                data-testid="input-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-slate-900 border-slate-700 text-white mt-1"
                placeholder="Ваше ім'я"
              />
              {errors.name && (
                <p className="text-red-400 text-sm mt-1" data-testid="error-name">{errors.name}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <Label htmlFor="phone" className="text-slate-300">
                Телефон
              </Label>
              <InputMask
                mask="+380 (99) 999-99-99"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              >
                {(inputProps) => (
                  <Input
                    {...inputProps}
                    id="phone"
                    data-testid="input-phone"
                    className="bg-slate-900 border-slate-700 text-white mt-1"
                    placeholder="+380 (XX) XXX-XX-XX"
                  />
                )}
              </InputMask>
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email" className="text-slate-300">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                data-testid="input-email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-slate-900 border-slate-700 text-white mt-1"
                placeholder="your@email.com"
              />
              {errors.email && (
                <p className="text-red-400 text-sm mt-1" data-testid="error-email">{errors.email}</p>
              )}
            </div>

            {errors.contact && (
              <p className="text-red-400 text-sm" data-testid="error-contact">{errors.contact}</p>
            )}

            {/* Message */}
            <div>
              <Label htmlFor="message" className="text-slate-300">
                Повідомлення
              </Label>
              <Textarea
                id="message"
                data-testid="input-message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="bg-slate-900 border-slate-700 text-white mt-1 min-h-[100px]"
                placeholder="Розкажіть про ваш проєкт..."
              />
            </div>

            {/* Consent */}
            <div className="flex items-start space-x-2">
              <Checkbox
                id="consent"
                data-testid="checkbox-consent"
                checked={formData.consent}
                onCheckedChange={(checked) => setFormData({ ...formData, consent: checked })}
                className="mt-1"
              />
              <Label htmlFor="consent" className="text-sm text-slate-400 cursor-pointer">
                Я погоджуюся з{' '}
                <a href="/privacy" className="text-cyan-400 hover:underline">
                  політикою конфіденційності
                </a>
              </Label>
            </div>
            {errors.consent && (
              <p className="text-red-400 text-sm" data-testid="error-consent">{errors.consent}</p>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              data-testid="submit-button"
              disabled={isSubmitting}
              className="w-full btn-primary bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Відправлення...
                </>
              ) : (
                'Відправити заявку'
              )}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}