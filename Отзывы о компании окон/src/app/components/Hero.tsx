import { Phone } from 'lucide-react';

export function Hero() {
  return (
    <section className="bg-gradient-to-br from-primary to-[#b91c1c] text-primary-foreground py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-primary-foreground mb-4">Качественные окна для вашего дома</h2>
        <p className="text-lg mb-8 opacity-95">
          Профессиональный монтаж, гарантия качества, доступные цены
        </p>
        <div className="flex gap-4 justify-center">
          <button className="bg-white text-primary px-8 py-3 rounded-lg hover:bg-opacity-90 transition-all flex items-center gap-2">
            <Phone className="w-5 h-5" />
            Заказать звонок
          </button>
          <button className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-primary transition-all">
            Рассчитать стоимость
          </button>
        </div>
      </div>
    </section>
  );
}
