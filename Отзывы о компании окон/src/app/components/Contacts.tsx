import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export function Contacts() {
  return (
    <section id="contacts" className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <h2 className="text-center mb-12">Контакты</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="mb-1">Телефон</h4>
                <p className="text-muted-foreground">+7 (843) 123-45-67</p>
                <p className="text-muted-foreground">+7 (843) 765-43-21</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="mb-1">Email</h4>
                <p className="text-muted-foreground">info@okna-kazan.ru</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="mb-1">Адрес</h4>
                <p className="text-muted-foreground">
                  г. Казань, ул. Баумана, д. 58<br />
                  Офис 301
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="mb-1">Режим работы</h4>
                <p className="text-muted-foreground">
                  Пн-Пт: 9:00 - 19:00<br />
                  Сб-Вс: 10:00 - 17:00
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-md">
            <h3 className="mb-6">Заказать обратный звонок</h3>
            <form className="space-y-4">
              <div>
                <label className="block mb-2">Ваше имя</label>
                <input
                  type="text"
                  placeholder="Введите имя"
                  className="w-full px-4 py-2 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block mb-2">Телефон</label>
                <input
                  type="tel"
                  placeholder="+7 (___) ___-__-__"
                  className="w-full px-4 py-2 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block mb-2">Комментарий</label>
                <textarea
                  placeholder="Ваш вопрос или пожелание"
                  rows={3}
                  className="w-full px-4 py-2 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-white py-3 rounded-lg hover:bg-opacity-90 transition-all"
              >
                Отправить заявку
              </button>
              <p className="text-xs text-muted-foreground text-center">
                Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
