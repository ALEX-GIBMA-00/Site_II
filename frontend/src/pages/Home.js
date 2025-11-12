import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Shield, Cpu, Rocket, CheckCircle } from 'lucide-react';
import ApplicationModal from '@/components/ApplicationModal';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Швидкість',
      description: 'Блискавична розробка та впровадження рішень',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Безпека',
      description: 'Максимальний захист ваших даних',
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: 'Технології',
      description: 'Новітні технології та інструменти',
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: 'Інновації',
      description: 'Інноваційний підхід до кожного проєкту',
    },
  ];

  const benefits = [
    'Досвід понад 10 років на ринку',
    'Понад 500 успішних проєктів',
    'Команда з 50+ професіоналів',
    '24/7 технічна підтримка',
    'Гнучкі умови співпраці',
    'Гарантія якості',
  ];

  return (
    <div className="min-h-screen" data-testid="home-page">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden tech-pattern">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />
        </div>

        <div className="container mx-auto px-4 py-32 relative z-10">
          <div className={`text-center max-w-4xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight" data-testid="hero-title">
              <span className="gradient-text">
                Інноваційні IT-рішення
              </span>
              <br />
              <span className="text-white">для вашого майбутнього</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-400 mb-8 max-w-2xl mx-auto">
              Ми створюємо передові технологічні рішення, які трансформують ваш бізнес та відкривають нові можливості
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => setIsModalOpen(true)}
                data-testid="hero-cta-button"
                className="btn-primary bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white px-8 py-6 text-lg"
              >
                Залишити заявку
                <ArrowRight className="ml-2" />
              </Button>
              <Button
                variant="outline"
                data-testid="hero-learn-more"
                className="glass-effect border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 px-8 py-6 text-lg"
                onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
              >
                Дізнатися більше
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-slate-950" data-testid="features-section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
              Наші переваги
            </h2>
            <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
              Чому клієнти обирають нас
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                data-testid={`feature-card-${index}`}
                className="glass-effect glow-border rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center mb-4 text-white group-hover:animate-pulse-glow">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 tech-pattern" data-testid="benefits-section">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-12 text-center">
              Чому ми?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  data-testid={`benefit-item-${index}`}
                  className="flex items-start space-x-3 glass-effect rounded-lg p-4"
                >
                  <CheckCircle className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                  <span className="text-slate-300">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-950" data-testid="cta-section">
        <div className="container mx-auto px-4">
          <div className="glass-effect glow-border rounded-2xl p-12 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">
              Готові почати?
            </h2>
            <p className="text-base sm:text-lg text-slate-400 mb-8">
              Залишіть заявку, і ми зв'яжемося з вами протягом 24 годин
            </p>
            <Button
              onClick={() => setIsModalOpen(true)}
              data-testid="cta-footer-button"
              className="btn-primary bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white px-8 py-6 text-lg"
            >
              Залишити заявку
              <ArrowRight className="ml-2" />
            </Button>
          </div>
        </div>
      </section>

      <ApplicationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}