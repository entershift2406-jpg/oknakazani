import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Сколько времени занимает установка окон?',
      answer: 'Стандартная установка одного окна занимает 2-3 часа. Замена всех окон в типовой квартире выполняется за 1 день.'
    },
    {
      question: 'Какая гарантия на окна и монтаж?',
      answer: 'Мы предоставляем гарантию от 3 до 10 лет в зависимости от выбранного пакета. Гарантия распространяется как на конструкции, так и на монтажные работы.'
    },
    {
      question: 'Можно ли установить окна зимой?',
      answer: 'Да, современные технологии позволяют устанавливать окна круглый год при температуре до -15°C. Используем специальную монтажную пену для низких температур.'
    },
    {
      question: 'Как происходит замер?',
      answer: 'Замер абсолютно бесплатный. Специалист приедет в удобное для вас время, произведет точные замеры, ответит на все вопросы и поможет выбрать оптимальную конфигурацию окон.'
    },
    {
      question: 'Какие способы оплаты доступны?',
      answer: 'Принимаем наличный и безналичный расчет. Возможна оплата по этапам: 30% - предоплата, 70% - после установки. Работаем с рассрочкой.'
    }
  ];

  return (
    <section id="faq" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-center mb-12">Часто задаваемые вопросы</h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-border rounded-lg overflow-hidden">
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-muted transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <h4 className="pr-4">{faq.question}</h4>
                <ChevronDown
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 text-muted-foreground">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
