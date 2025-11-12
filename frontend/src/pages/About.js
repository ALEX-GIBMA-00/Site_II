import { Users, Target, Award, TrendingUp } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: <Users className="w-8 h-8" />, value: '50+', label: 'Професіоналів' },
    { icon: <Target className="w-8 h-8" />, value: '500+', label: 'Проєктів' },
    { icon: <Award className="w-8 h-8" />, value: '10+', label: 'Років досвіду' },
    { icon: <TrendingUp className="w-8 h-8" />, value: '98%', label: 'Задоволених клієнтів' },
  ];

  const values = [
    {
      title: 'Інновації',
      description: 'Ми постійно шукаємо нові підходи та технології для вирішення задач наших клієнтів.',
    },
    {
      title: 'Якість',
      description: 'Кожен проєкт виконується з максимальною увагою до деталей та дотриманням стандартів.',
    },
    {
      title: 'Партнерство',
      description: 'Ми будуємо довгострокові відносини з клієнтами, засновані на довірі та взаємовигоді.',
    },
    {
      title: 'Розвиток',
      description: 'Наша команда постійно вчиться та розвивається, щоб залишатися на передовій технологій.',
    },
  ];

  return (
    <div className="min-h-screen pt-24" data-testid="about-page">
      {/* Hero Section */}
      <section className="py-20 tech-pattern">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text mb-6" data-testid="about-title">
              Про TechVision
            </h1>
            <p className="text-base sm:text-lg text-slate-400 mb-8">
              Ми - команда професіоналів, які захоплені технологіями та інноваціями. Наша місія - створювати рішення, які змінюють світ на краще.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-950" data-testid="stats-section">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                data-testid={`stat-card-${index}`}
                className="glass-effect glow-border rounded-xl p-8 text-center hover:transform hover:scale-105 transition-all"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center mx-auto mb-4 text-white">
                  {stat.icon}
                </div>
                <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 tech-pattern" data-testid="mission-section">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-8 text-center">
              Наша місія
            </h2>
            <div className="glass-effect rounded-2xl p-8">
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                TechVision - це команда талановитих розробників, дизайнерів та проектних менеджерів, які об'єднані спільною метою - створювати інноваційні IT-рішення, які допомагають бізнесу рости та розвиватися.
              </p>
              <p className="text-slate-300 text-lg leading-relaxed">
                За 10 років роботи ми реалізували більш 500 проєктів різної складності - від стартапів до крупних корпоративних систем. Наші клієнти цінують нас за професіоналізм, надійність та індивідуальний підхід до кожного проєкту.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-slate-950" data-testid="values-section">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-12 text-center">
              Наші цінності
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  data-testid={`value-card-${index}`}
                  className="glass-effect glow-border rounded-xl p-6 hover:transform hover:scale-105 transition-all"
                >
                  <h3 className="text-xl font-semibold text-cyan-400 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}