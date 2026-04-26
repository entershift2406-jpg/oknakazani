export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-6">
          <div>
            <h4 className="text-primary-foreground mb-4">Окна Казани</h4>
            <p className="text-sm opacity-90">
              Профессиональная установка окон в Казани с 2010 года
            </p>
          </div>
          <div>
            <h4 className="text-primary-foreground mb-4">Услуги</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>Пластиковые окна</li>
              <li>Алюминиевые конструкции</li>
              <li>Остекление балконов</li>
              <li>Ремонт и обслуживание</li>
            </ul>
          </div>
          <div>
            <h4 className="text-primary-foreground mb-4">Контакты</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>+7 (843) 123-45-67</li>
              <li>info@okna-kazan.ru</li>
              <li>г. Казань, ул. Баумана, 58</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/20 pt-6 text-center text-sm opacity-75">
          <p>&copy; 2026 Окна Казани. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
