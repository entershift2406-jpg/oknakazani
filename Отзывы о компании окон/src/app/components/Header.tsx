import { Star } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-primary text-primary-foreground py-4 sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-primary-foreground">Окна Казани</h1>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current text-yellow-300" />
                ))}
              </div>
              <span className="text-sm opacity-90">37 оценок</span>
            </div>
          </div>
          <nav>
            <ul className="flex gap-6 text-sm">
              <li><a href="#info" className="hover:opacity-80 transition-opacity">О нас</a></li>
              <li><a href="#services" className="hover:opacity-80 transition-opacity">Услуги</a></li>
              <li><a href="#prices" className="hover:opacity-80 transition-opacity">Цены</a></li>
              <li><a href="#reviews" className="hover:opacity-80 transition-opacity">Отзывы</a></li>
              <li><a href="#contacts" className="hover:opacity-80 transition-opacity">Контакты</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
