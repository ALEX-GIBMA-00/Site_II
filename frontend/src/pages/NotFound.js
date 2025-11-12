import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 tech-pattern" data-testid="not-found-page">
      <div className="text-center px-4">
        <div className="mb-8">
          <h1 className="text-9xl font-bold gradient-text mb-4" data-testid="error-code">
            404
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-cyan-500 to-purple-600 mx-auto mb-6"></div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Сторінку не знайдено
          </h2>
          <p className="text-base sm:text-lg text-slate-400 mb-8 max-w-md mx-auto">
            Вибачте, але сторінка, яку ви шукаєте, не існує або була переміщена.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button
              data-testid="home-button"
              className="btn-primary bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white px-8 py-6 text-lg"
            >
              <Home className="w-5 h-5 mr-2" />
              На головну
            </Button>
          </Link>
          <Button
            onClick={() => window.history.back()}
            data-testid="back-button"
            variant="outline"
            className="glass-effect border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 px-8 py-6 text-lg"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Назад
          </Button>
        </div>

        {/* Decorative Elements */}
        <div className="mt-16 relative">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl animate-float"></div>
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-48 h-48 bg-purple-500/5 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
      </div>
    </div>
  );
}