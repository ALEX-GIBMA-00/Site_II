import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800" data-testid="footer">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-xl">IT</span>
              </div>
              <span className="text-xl font-bold gradient-text">TechVision</span>
            </div>
            <p className="text-slate-400 text-sm">
              Інноваційні IT-рішення для вашого бізнесу. Створюємо майбутнє разом.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Швидкі посилання</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors" data-testid="footer-link-home">
                  Головна
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors" data-testid="footer-link-about">
                  Про нас
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors" data-testid="footer-link-contact">
                  Контакти
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors" data-testid="footer-link-privacy">
                  Політика конфіденційності
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Контакти</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-slate-400 text-sm">
                <Phone size={16} className="text-cyan-400" />
                <span>+380 (50) 123-45-67</span>
              </li>
              <li className="flex items-center space-x-2 text-slate-400 text-sm">
                <Mail size={16} className="text-cyan-400" />
                <span>info@techvision.ua</span>
              </li>
              <li className="flex items-center space-x-2 text-slate-400 text-sm">
                <MapPin size={16} className="text-cyan-400" />
                <span>Київ, Україна</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-white font-semibold mb-4">Соціальні мережі</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                data-testid="social-facebook"
                className="w-10 h-10 rounded-lg glass-effect flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400 transition-all"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                data-testid="social-twitter"
                className="w-10 h-10 rounded-lg glass-effect flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400 transition-all"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                data-testid="social-linkedin"
                className="w-10 h-10 rounded-lg glass-effect flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400 transition-all"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                data-testid="social-instagram"
                className="w-10 h-10 rounded-lg glass-effect flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400 transition-all"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 text-center">
          <p className="text-slate-400 text-sm" data-testid="copyright">
            © 2025 TechVision. Всі права захищені.
          </p>
        </div>
      </div>
    </footer>
  );
}