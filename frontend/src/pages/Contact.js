import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { MapPin, Phone, Mail, Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';
// InputMask removed due to React 19 compatibility

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function Contact() {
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
        setFormData({
          name: '',
          phone: '',
          email: '',
          message: '',
          consent: false,
        });
        setIsSuccess(false);
      }, 3000);
    } catch (error) {
      toast.error(
        error.response?.data?.detail || 'Помилка при відправці заявки'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-24" data-testid="contact-page">
      {/* Hero Section */}
      <section className="py-20 tech-pattern">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text mb-6" data-testid="contact-title">
              Зв'яжіться з нами
            </h1>
            <p className="text-base sm:text-lg text-slate-400">
              Ми завжди раді відповісти на ваші запитання
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold gradient-text mb-8">
                Контактна інформація
              </h2>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start space-x-4 glass-effect rounded-lg p-4" data-testid="contact-info-phone">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Телефон</h3>
                    <p className="text-slate-400">+380 (50) 123-45-67</p>
                    <p className="text-slate-400">+380 (67) 890-12-34</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 glass-effect rounded-lg p-4" data-testid="contact-info-email">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Email</h3>
                    <p className="text-slate-400">info@techvision.ua</p>
                    <p className="text-slate-400">support@techvision.ua</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 glass-effect rounded-lg p-4" data-testid="contact-info-address">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Адреса</h3>
                    <p className="text-slate-400">вул. Хрещатик, 1</p>
                    <p className="text-slate-400">Київ, 01001, Україна</p>
                  </div>
                </div>
              </div>

              {/* Google Map */}
              <div className="glass-effect glow-border rounded-xl overflow-hidden" data-testid="google-map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2540.639893578468!2d30.52265431573389!3d50.450441079476065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4ce50d12b0a4f%3A0x191b33c5e67c38db!2z0YPQuy4g0KXRgNC10YnQsNGC0LjQuiwgMS8yLCDQmtC40LXQsiwgMDIwMDA!5e0!3m2!1sru!2sua!4v1642503687452!5m2!1sru!2sua"
                  width="100%"
                  height="350"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Google Maps"
                ></iframe>
              </div>
            </div>

            {/* Contact Form */}
            <div className="glass-effect glow-border rounded-xl p-8">
              <h2 className="text-2xl font-bold gradient-text mb-6">
                Залишити заявку
              </h2>

              {isSuccess ? (
                <div className="py-12 text-center" data-testid="success-message">
                  <CheckCircle2 className="w-16 h-16 text-green-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Дякуємо!
                  </h3>
                  <p className="text-slate-400">
                    Вашу заявку отримано. Ми зв'яжемося з вами найближчим часом.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                  {/* Name */}
                  <div>
                    <Label htmlFor="contact-name" className="text-slate-300">
                      Ім'я *
                    </Label>
                    <Input
                      id="contact-name"
                      data-testid="contact-input-name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-slate-900 border-slate-700 text-white mt-1"
                      placeholder="Ваше ім'я"
                    />
                    {errors.name && (
                      <p className="text-red-400 text-sm mt-1" data-testid="contact-error-name">{errors.name}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <Label htmlFor="contact-phone" className="text-slate-300">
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
                          id="contact-phone"
                          data-testid="contact-input-phone"
                          className="bg-slate-900 border-slate-700 text-white mt-1"
                          placeholder="+380 (XX) XXX-XX-XX"
                        />
                      )}
                    </InputMask>
                  </div>

                  {/* Email */}
                  <div>
                    <Label htmlFor="contact-email" className="text-slate-300">
                      Email
                    </Label>
                    <Input
                      id="contact-email"
                      type="email"
                      data-testid="contact-input-email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-slate-900 border-slate-700 text-white mt-1"
                      placeholder="your@email.com"
                    />
                    {errors.email && (
                      <p className="text-red-400 text-sm mt-1" data-testid="contact-error-email">{errors.email}</p>
                    )}
                  </div>

                  {errors.contact && (
                    <p className="text-red-400 text-sm" data-testid="contact-error-contact">{errors.contact}</p>
                  )}

                  {/* Message */}
                  <div>
                    <Label htmlFor="contact-message" className="text-slate-300">
                      Повідомлення
                    </Label>
                    <Textarea
                      id="contact-message"
                      data-testid="contact-input-message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="bg-slate-900 border-slate-700 text-white mt-1 min-h-[120px]"
                      placeholder="Розкажіть про ваш проєкт..."
                    />
                  </div>

                  {/* Consent */}
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="contact-consent"
                      data-testid="contact-checkbox-consent"
                      checked={formData.consent}
                      onCheckedChange={(checked) => setFormData({ ...formData, consent: checked })}
                      className="mt-1"
                    />
                    <Label htmlFor="contact-consent" className="text-sm text-slate-400 cursor-pointer">
                      Я погоджуюся з{' '}
                      <a href="/privacy" className="text-cyan-400 hover:underline">
                        політикою конфіденційності
                      </a>
                    </Label>
                  </div>
                  {errors.consent && (
                    <p className="text-red-400 text-sm" data-testid="contact-error-consent">{errors.consent}</p>
                  )}

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    data-testid="contact-submit-button"
                    disabled={isSubmitting}
                    className="w-full btn-primary bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white py-6 text-lg"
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
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}