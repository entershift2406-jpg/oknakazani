import { Shield, Award, Clock, Wrench } from 'lucide-react';

export function Info() {
  const features = [
    {
      icon: Shield,
      title: 'Гарантия качества',
      description: 'Официальная гарантия на все виды работ и материалы'
    },
    {
      icon: Award,
      title: 'Опытные специалисты',
      description: 'Профессиональные монтажники с опытом работы более 10 лет'
    },
    {
      icon: Clock,
      title: 'Быстрый монтаж',
      description: 'Установка окон за 1-2 дня без пыли и грязи'
    },
    {
      icon: Wrench,
      title: 'Полный сервис',
      description: 'От замера до установки и обслуживания под ключ'
    }
  ];

  return (
    <section id="info" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-center mb-12 text-foreground">О компании</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full mb-4">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
