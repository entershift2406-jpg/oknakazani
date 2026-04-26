import { Check } from 'lucide-react';

export function Prices() {
  const packages = [
    {
      name: 'Базовый',
      price: '12 000',
      features: [
        'Профиль REHAU 60мм',
        'Двухкамерный стеклопакет',
        'Стандартная фурнитура',
        'Белый цвет',
        'Гарантия 3 года'
      ]
    },
    {
      name: 'Оптимальный',
      price: '18 000',
      features: [
        'Профиль REHAU 70мм',
        'Энергосберегающий стеклопакет',
        'Немецкая фурнитура',
        'Любой цвет по RAL',
        'Гарантия 5 лет',
        'Москитная сетка в подарок'
      ],
      popular: true
    },
    {
      name: 'Премиум',
      price: '25 000',
      features: [
        'Профиль REHAU 80мм',
        'Трехкамерный стеклопакет',
        'Премиальная фурнитура',
        'Ламинация под дерево',
        'Гарантия 10 лет',
        'Москитная сетка + отлив'
      ]
    }
  ];

  return (
    <section id="prices" className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <h2 className="text-center mb-4">Цены</h2>
        <p className="text-center text-muted-foreground mb-12">
          Стоимость указана за стандартное окно 1400×1400 мм с установкой
        </p>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg p-8 ${
                pkg.popular ? 'ring-2 ring-primary shadow-xl relative' : 'shadow-md'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm">
                  Популярный выбор
                </div>
              )}
              <h3 className="text-center mb-4">{pkg.name}</h3>
              <div className="text-center mb-6">
                <span className="text-primary" style={{ fontSize: '2.5rem', fontWeight: 600 }}>
                  {pkg.price}
                </span>
                <span className="text-muted-foreground"> ₽</span>
              </div>
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-lg transition-all ${
                pkg.popular
                  ? 'bg-primary text-white hover:bg-opacity-90'
                  : 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
              }`}>
                Заказать
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
