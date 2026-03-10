import { useState } from 'react';
import { ChevronDown, MessageCircleQuestion, ArrowRight } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const faqItems: FAQItem[] = [
  {
    question: 'Сколько стоит окно REHAU?',
    answer: 'Стоимость окна зависит от размеров, типа профиля, стеклопакета и дополнительных опций. Ориентировочная цена одностворчатого окна — от 8 900 ₽, двустворчатого — от 12 900 ₽, балконного блока — от 18 500 ₽. Для точного расчёта вызовите бесплатного замерщика.',
    category: 'Цены',
  },
  {
    question: 'Сколько длится монтаж?',
    answer: 'Установка одного окна занимает в среднем 2–3 часа. Полная замена окон в однокомнатной квартире — 1 день, в двух- и трёхкомнатной — 1–2 дня. Мы работаем аккуратно и убираем за собой строительный мусор.',
    category: 'Монтаж',
  },
  {
    question: 'Можно ли устанавливать окна зимой?',
    answer: 'Да, современные технологии позволяют устанавливать окна при температуре до –15°C. Мы используем специальную зимнюю монтажную пену и герметики, которые сохраняют свои свойства при низких температурах. Квартира не успевает остыть — демонтаж и установка одного окна занимает около 30 минут.',
    category: 'Монтаж',
  },
  {
    question: 'Будет ли холодно после установки?',
    answer: 'Нет, наоборот — станет значительно теплее. Профили REHAU имеют от 3 до 6 камер, что обеспечивает отличную теплоизоляцию. Двухкамерный стеклопакет с энергосберегающим стеклом сохраняет до 40% больше тепла по сравнению с обычными окнами. Многие клиенты отмечают снижение расходов на отопление.',
    category: 'Качество',
  },
  {
    question: 'Какой профиль REHAU лучше выбрать?',
    answer: 'Для стандартных квартир подойдёт REHAU Blitz (3 камеры) — оптимальное соотношение цены и качества. Для повышенной тепло- и шумоизоляции рекомендуем REHAU Grazio (5 камер). Для загородных домов и панорамного остекления — REHAU Delight (5–6 камер). Наш замерщик поможет подобрать оптимальный вариант.',
    category: 'Качество',
  },
  {
    question: 'Как долго прослужат окна?',
    answer: 'Срок службы окон REHAU — от 40 до 60 лет. Профиль не желтеет, не трескается и не деформируется. Фурнитура рассчитана на 20 000+ циклов открывания. При правильном уходе окна сохраняют все свои свойства на протяжении десятилетий.',
    category: 'Качество',
  },
  {
    question: 'Нужно ли убирать обои перед заменой окон?',
    answer: 'Нет, убирать обои не нужно. Мы аккуратно демонтируем старое окно, устанавливаем новое и восстанавливаем откосы. Рекомендуем делать замену окон до чистовой отделки, но это не обязательно — наши мастера работают аккуратно и закрывают пространство защитной плёнкой.',
    category: 'Монтаж',
  },
  {
    question: 'Вы вывозите старые окна?',
    answer: 'Да, демонтаж старых окон и вывоз строительного мусора входит в стоимость работ. После установки мы проводим уборку рабочей зоны. Вам не нужно ни о чём беспокоиться.',
    category: 'Сервис',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <MessageCircleQuestion className="w-4 h-4" />
            Частые вопросы
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Ответы на <span className="text-red-600">вопросы</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Собрали самые частые вопросы наших клиентов. Не нашли ответ? Свяжитесь с нами.
          </p>
        </div>

        {/* FAQ Content */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left - Categories summary */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-8 space-y-6">
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="font-bold text-gray-900 mb-4">Категории вопросов</h3>
                <div className="space-y-2">
                  {['Цены', 'Монтаж', 'Качество', 'Сервис'].map((cat) => {
                    const count = faqItems.filter((i) => i.category === cat).length;
                    return (
                      <div
                        key={cat}
                        className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-white transition-colors"
                      >
                        <span className="text-sm text-gray-600">{cat}</span>
                        <span className="text-xs bg-white text-gray-400 px-2 py-0.5 rounded-full border border-gray-200">
                          {count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Contact card */}
              <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-2xl p-6 text-white">
                <MessageCircleQuestion className="w-8 h-8 mb-4 opacity-80" />
                <h3 className="font-bold mb-2">Не нашли ответ?</h3>
                <p className="text-red-100 text-sm mb-4">
                  Задайте вопрос нашему специалисту — ответим в течение 15 минут
                </p>
                <button className="bg-white text-red-600 px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-red-50 transition-colors flex items-center gap-2">
                  Задать вопрос
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right - Accordion */}
          <div className="lg:col-span-8 space-y-3">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'border-red-200 bg-red-50/30 shadow-sm'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <button
                    onClick={() => toggle(index)}
                    className="w-full flex items-center gap-4 p-5 md:p-6 text-left"
                  >
                    {/* Number */}
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-red-600 text-white'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      {index + 1}
                    </div>

                    {/* Question */}
                    <span
                      className={`flex-1 font-semibold transition-colors ${
                        isOpen ? 'text-gray-900' : 'text-gray-700'
                      }`}
                    >
                      {item.question}
                    </span>

                    {/* Category tag */}
                    <span className="hidden sm:block text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full flex-shrink-0">
                      {item.category}
                    </span>

                    {/* Arrow */}
                    <ChevronDown
                      className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-red-500' : ''
                      }`}
                    />
                  </button>

                  {/* Answer */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? 'max-h-96' : 'max-h-0'
                    }`}
                  >
                    <div className="px-5 md:px-6 pb-5 md:pb-6 pl-[4.25rem] md:pl-[4.75rem]">
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
