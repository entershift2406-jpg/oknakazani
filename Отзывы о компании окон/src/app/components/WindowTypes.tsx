import { Package } from 'lucide-react';

export function WindowTypes() {
  const windowTypes = [
    {
      title: 'Пластиковые окна',
      description: 'Современные энергоэффективные конструкции из ПВХ-профиля',
      popular: true
    },
    {
      title: 'Деревянные окна',
      description: 'Экологичные окна из натурального дерева со стеклопакетом'
    },
    {
      title: 'Деревянные окна без стеклопакета',
      description: 'Классические деревянные рамы для дач и загородных домов'
    },
    {
      title: 'Алюминиевые окна со стеклопакетом',
      description: 'Прочные и долговечные конструкции для больших проемов'
    },
    {
      title: 'Алюминиевые окна без стеклопакета',
      description: 'Холодное остекление для балконов и веранд'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-center mb-4">Типы окон</h2>
        <p className="text-center text-muted-foreground mb-12">
          Предлагаем широкий выбор оконных конструкций для любых задач
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {windowTypes.map((type, index) => (
            <div
              key={index}
              className={`bg-muted rounded-lg p-6 hover:shadow-lg transition-all ${
                type.popular ? 'ring-2 ring-primary' : ''
              }`}
            >
              {type.popular && (
                <div className="inline-block bg-primary text-white px-3 py-1 rounded-full text-sm mb-4">
                  Популярный выбор
                </div>
              )}
              <div className="flex items-start gap-3 mb-3">
                <Package className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <h3 className="flex-1">{type.title}</h3>
              </div>
              <p className="text-muted-foreground text-sm">{type.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
