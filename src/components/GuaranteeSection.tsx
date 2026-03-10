import { Shield, Wrench, Headphones, CheckCircle2, ArrowRight } from 'lucide-react';

const guarantees = [
  {
    icon: Shield,
    years: '10',
    unit: 'лет',
    title: 'Гарантия на профиль',
    description: 'Оригинальный профиль REHAU сохраняет белизну, прочность и теплоизоляционные свойства на протяжении десятилетий. Мы даём расширенную гарантию от производителя.',
    features: [
      'Не желтеет со временем',
      'Устойчив к деформации',
      'Сертифицирован в России',
    ],
    color: 'red' as const,
  },
  {
    icon: Wrench,
    years: '5',
    unit: 'лет',
    title: 'Гарантия на монтаж',
    description: 'Наши монтажники проходят сертификацию REHAU. Мы уверены в качестве установки и отвечаем за каждый шов, каждый крепёж и каждый узел примыкания.',
    features: [
      'Контроль качества на объекте',
      'Фотоотчёт выполненных работ',
      'Бесплатное устранение дефектов',
    ],
    color: 'blue' as const,
  },
  {
    icon: Headphones,
    years: '∞',
    unit: '',
    title: 'Сервисное обслуживание',
    description: 'После установки мы не исчезаем. Регулировка, замена уплотнителей, смазка фурнитуры — всё входит в пост-гарантийное обслуживание по специальным ценам.',
    features: [
      'Выезд мастера в течение 24 ч',
      'Регулировка фурнитуры',
      'Замена комплектующих',
    ],
    color: 'green' as const,
  },
];

const colorMap = {
  red: {
    bg: 'bg-red-50',
    iconBg: 'bg-red-100',
    iconText: 'text-red-600',
    border: 'border-red-200',
    yearText: 'text-red-600',
    checkBg: 'bg-red-100',
    checkText: 'text-red-600',
    accent: 'from-red-500 to-red-600',
  },
  blue: {
    bg: 'bg-blue-50',
    iconBg: 'bg-blue-100',
    iconText: 'text-blue-600',
    border: 'border-blue-200',
    yearText: 'text-blue-600',
    checkBg: 'bg-blue-100',
    checkText: 'text-blue-600',
    accent: 'from-blue-500 to-blue-600',
  },
  green: {
    bg: 'bg-emerald-50',
    iconBg: 'bg-emerald-100',
    iconText: 'text-emerald-600',
    border: 'border-emerald-200',
    yearText: 'text-emerald-600',
    checkBg: 'bg-emerald-100',
    checkText: 'text-emerald-600',
    accent: 'from-emerald-500 to-emerald-600',
  },
};

export default function GuaranteeSection() {
  return (
    <section id="guarantee" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white text-gray-600 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-gray-200">
            <Shield className="w-4 h-4 text-red-500" />
            Ваша защита
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Тройная <span className="text-red-600">гарантия</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Мы несём ответственность за каждый этап — от производства профиля до финальной проверки установки
          </p>
        </div>

        {/* Guarantee Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {guarantees.map((item) => {
            const colors = colorMap[item.color];
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
              >
                {/* Top accent bar */}
                <div className={`h-1.5 bg-gradient-to-r ${colors.accent}`} />

                <div className="p-6 lg:p-8">
                  {/* Icon & Years */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl ${colors.iconBg} ${colors.iconText} flex items-center justify-center`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <div className="text-right">
                      <div className={`text-4xl font-black ${colors.yearText} leading-none`}>
                        {item.years}
                      </div>
                      {item.unit && (
                        <div className="text-sm text-gray-400 font-medium">{item.unit}</div>
                      )}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-3">
                    {item.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full ${colors.checkBg} ${colors.checkText} flex items-center justify-center flex-shrink-0`}>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust bar */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
          <div className="flex flex-col lg:flex-row items-center gap-6">
            {/* Shield visual */}
            <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-500/25">
              <Shield className="w-10 h-10 text-white" />
            </div>

            <div className="flex-1 text-center lg:text-left">
              <h3 className="text-lg font-bold text-gray-900 mb-1">
                Все гарантии фиксируются в договоре
              </h3>
              <p className="text-gray-500 text-sm">
                Вы получаете официальный договор с прописанными сроками гарантии, паспорт на изделия
                и акт выполненных работ. Никаких устных обещаний — только документы.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <button className="bg-red-600 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-red-700 transition-colors shadow-lg shadow-red-500/25 flex items-center gap-2">
                Получить консультацию
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
