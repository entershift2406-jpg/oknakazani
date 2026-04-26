export function Photos() {
  const photos = [
    { title: 'Монтаж пластиковых окон', category: 'Работа' },
    { title: 'Готовые окна REHAU', category: 'Продукция' },
    { title: 'Установка в квартире', category: 'Работа' },
    { title: 'Панорамное остекление', category: 'Проекты' },
    { title: 'Окна с ламинацией', category: 'Продукция' },
    { title: 'Балконный блок', category: 'Проекты' }
  ];

  return (
    <section id="photos" className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <h2 className="text-center mb-12">Фото</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {photos.map((photo, index) => (
            <div key={index} className="relative group overflow-hidden rounded-lg aspect-square bg-accent cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
                <div className="text-center text-white">
                  <p className="text-sm opacity-75 mb-1">{photo.category}</p>
                  <h4 className="text-white">{photo.title}</h4>
                </div>
              </div>
              <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white">Посмотреть</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
