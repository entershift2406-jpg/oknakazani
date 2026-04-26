import { Star, User } from 'lucide-react';

export function Reviews() {
  const reviews = [
    {
      author: 'Jerold',
      reviewCount: 21,
      rating: 5,
      date: '4 января 2026',
      title: 'В восторге',
      text: 'Хорошая компания по установке окон. Качественные конструкции, профессиональный монтаж и внимательные замерщики. В помещении стало тише и теплее.'
    },
    {
      author: 'Марина К.',
      reviewCount: 8,
      rating: 5,
      date: '28 декабря 2025',
      title: 'Отличная работа',
      text: 'Заказывали окна на всю квартиру. Всё сделали быстро и аккуратно. Особенно порадовало качество уборки после монтажа. Рекомендую!'
    },
    {
      author: 'Андрей С.',
      reviewCount: 15,
      rating: 5,
      date: '15 декабря 2025',
      title: 'Профессионалы своего дела',
      text: 'Устанавливали окна в новостройке. Замерщик приехал вовремя, всё подробно объяснил. Монтаж выполнили за один день. Очень довольны результатом.'
    }
  ];

  return (
    <section id="reviews" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="mb-4">Отзывы</h2>
          <div className="flex items-center justify-center gap-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-current text-primary" />
              ))}
            </div>
            <span className="text-lg">5.0 · 37 оценок</span>
          </div>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {reviews.map((review, index) => (
            <div key={index} className="bg-muted rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white flex-shrink-0">
                  <User className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="mb-1">{review.author}</h4>
                      <p className="text-sm text-muted-foreground">{review.reviewCount} отзыв</p>
                    </div>
                    <span className="text-sm text-muted-foreground">{review.date}</span>
                  </div>
                  <div className="flex gap-1 mb-2">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current text-primary" />
                    ))}
                  </div>
                  <h4 className="mb-2">{review.title}</h4>
                  <p className="text-foreground">{review.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button className="border-2 border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary hover:text-white transition-all">
            Оставить отзыв
          </button>
        </div>
      </div>
    </section>
  );
}
