import { ClipboardList, Ruler, Settings, Factory, Wrench, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: ClipboardList,
    title: 'Заявка',
    description: 'Оставьте заявку на сайте или позвоните нам. Менеджер ответит на вопросы и подберёт удобное время.',
    duration: '5 минут',
    color: 'from-red-500 to-red-600',
  },
  {
    number: '02',
    icon: Ruler,
    title: 'Бесплатный замер',
    description: 'Специалист приедет к вам, сделает точные замеры, учтёт все нюансы и рассчитает итоговую стоимость.',
    duration: '30–60 минут',
    color: 'from-red-600 to-red-700',
  },
  {
    number: '03',
    icon: Settings,
    title: 'Подбор решения',
    description: 'Подберём оптимальный профиль REHAU, стеклопакет и фурнитуру под ваши задачи и бюджет.',
    duration: '1 день',
    color: 'from-red-700 to-red-800',
  },
  {
    number: '04',
    icon: Factory,
    title: 'Производство',
    description: 'Окна изготавливаются на сертифицированном производстве из оригинального профиля REHAU.',
    duration: '5–7 дней',
    color: 'from-gray-700 to-gray-800',
  },
  {
    number: '05',
    icon: Wrench,
    title: 'Монтаж',
    description: 'Профессиональная установка по технологии с пароизоляцией, утеплением и герметизацией швов.',
    duration: '1 день',
    color: 'from-gray-800 to-gray-900',
  },
  {
    number: '06',
    icon: CheckCircle2,
    title: 'Проверка и приёмка',
    description: 'Проверим работу каждого окна вместе с вами, подпишем акт и выдадим гарантийные документы.',
    duration: '30 минут',
    color: 'from-green-600 to-green-700',
  },
];

export default function InstallationProcessSection() {
  return (
    <section id="process" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-red-50 text-red-600 text-sm font-medium rounded-full mb-4">
            Процесс
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Как проходит <span className="text-red-600">установка</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            6 простых шагов от заявки до готовых окон. Весь процесс займёт 7–10 дней.
          </p>
        </div>

        {/* Steps — Timeline layout */}
        <div className="relative">
          {/* Vertical line (desktop) */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-red-200 via-gray-200 to-green-200 -translate-x-1/2" />

          <div className="space-y-8 lg:space-y-0">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isLeft = idx % 2 === 0;

              return (
                <div key={step.number} className="relative lg:flex lg:items-center lg:min-h-[180px]">
                  {/* Desktop layout — alternating */}
                  <div className={`lg:w-1/2 ${isLeft ? 'lg:pr-16 lg:text-right' : 'lg:pl-16 lg:ml-auto'}`}>
                    <div
                      className={`bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm
                                hover:shadow-lg hover:border-gray-200 transition-all duration-300 group`}
                    >
                      <div className={`flex items-start gap-5 ${isLeft ? 'lg:flex-row-reverse lg:text-right' : ''}`}>
                        {/* Icon */}
                        <div
                          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color}
                                    flex items-center justify-center flex-shrink-0
                                    group-hover:scale-110 transition-transform duration-300`}
                        >
                          <Icon className="w-6 h-6 text-white" />
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <div className={`flex items-center gap-3 mb-2 ${isLeft ? 'lg:justify-end' : ''}`}>
                            <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded-md">
                              ШАГ {step.number}
                            </span>
                            <span className="text-xs text-gray-400">
                              ~ {step.duration}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                          <p className="text-gray-500 leading-relaxed text-sm md:text-base">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Center dot (desktop) */}
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 items-center justify-center">
                    <div
                      className={`w-10 h-10 rounded-full bg-gradient-to-br ${step.color}
                                flex items-center justify-center text-white text-sm font-bold shadow-lg`}
                    >
                      {step.number}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gray-50 rounded-2xl p-8 md:p-10">
            <div className="text-center sm:text-left">
              <h3 className="text-xl font-bold text-gray-900 mb-1">
                Готовы начать?
              </h3>
              <p className="text-gray-500">
                Оставьте заявку — перезвоним через 15 минут
              </p>
            </div>
            <button className="px-8 py-4 bg-red-600 text-white font-semibold rounded-xl
                           hover:bg-red-700 transition-colors shadow-lg shadow-red-600/25 whitespace-nowrap">
              Оставить заявку
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
