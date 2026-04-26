import { Truck, CreditCard, Wallet, Building2, Smartphone, QrCode } from 'lucide-react';

export function Services() {
  const paymentMethods = [
    { icon: CreditCard, title: 'Оплата картой' },
    { icon: Wallet, title: 'Наличный расчёт' },
    { icon: Building2, title: 'Оплата через банк' },
    { icon: CreditCard, title: 'Перевод с карты' },
    { icon: QrCode, title: 'Оплата по QR-коду' }
  ];

  return (
    <section id="services" className="py-16 bg-accent">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Truck className="w-8 h-8 text-primary" />
              <h2>Услуги</h2>
            </div>
            <div className="bg-white rounded-lg p-8 text-center shadow-md">
              <h3 className="mb-3">Бесплатная доставка</h3>
              <p className="text-muted-foreground">
                Доставляем окна по Казани и Республике Татарстан. При заказе от 3-х окон доставка бесплатная.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-center mb-8">Способы оплаты</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {paymentMethods.map((method, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-6 text-center hover:shadow-md transition-shadow"
                >
                  <method.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <p className="text-sm">{method.title}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-muted-foreground mt-6 text-sm">
              Возможна рассрочка на 6 или 12 месяцев без процентов
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
