import { Check, X, ShieldCheck, Award } from 'lucide-react';

interface ComparisonRow {
  parameter: string;
  rehau: string;
  ordinary: string;
  rehauBetter: boolean;
}

const comparisonData: ComparisonRow[] = [
  {
    parameter: 'Толщина профиля',
    rehau: '70–86 мм',
    ordinary: '58–60 мм',
    rehauBetter: true,
  },
  {
    parameter: 'Количество камер',
    rehau: '5–6 камер',
    ordinary: '3 камеры',
    rehauBetter: true,
  },
  {
    parameter: 'Толщина стенки профиля',
    rehau: 'Класс А (≥3 мм)',
    ordinary: 'Класс B (≥2.5 мм)',
    rehauBetter: true,
  },
  {
    parameter: 'Теплоизоляция (R)',
    rehau: '0.94 м²·°C/Вт',
    ordinary: '0.60 м²·°C/Вт',
    rehauBetter: true,
  },
  {
    parameter: 'Шумоизоляция',
    rehau: 'до 45 дБ',
    ordinary: 'до 28 дБ',
    rehauBetter: true,
  },
  {
    parameter: 'Стеклопакет',
    rehau: '2-камерный, энергосберегающий',
    ordinary: '1-камерный, обычный',
    rehauBetter: true,
  },
  {
    parameter: 'Фурнитура',
    rehau: 'ROTO / Siegenia (Германия)',
    ordinary: 'Noname (Китай)',
    rehauBetter: true,
  },
  {
    parameter: 'Гарантия',
    rehau: '10 лет',
    ordinary: '1–2 года',
    rehauBetter: true,
  },
  {
    parameter: 'Срок службы',
    rehau: '50+ лет',
    ordinary: '15–20 лет',
    rehauBetter: true,
  },
  {
    parameter: 'Монтаж',
    rehau: 'По ГОСТ, с пароизоляцией',
    ordinary: 'Только пена',
    rehauBetter: true,
  },
];

export default function ComparisonSection() {
  return (
    <section id="comparison" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-red-50 text-red-600 text-sm font-medium rounded-full mb-4">
            Сравнение
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            REHAU <span className="text-red-600">vs</span> обычные окна
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Разница в деталях, которые определяют комфорт на десятилетия вперёд
          </p>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block">
          <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-gray-100">
            {/* Table Header */}
            <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-100">
              <div className="p-6 text-sm font-semibold text-gray-500 uppercase tracking-wider">
                Параметр
              </div>
              <div className="p-6 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-full">
                  <Award className="w-4 h-4" />
                  <span className="font-bold text-sm">Окна REHAU</span>
                </div>
              </div>
              <div className="p-6 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-600 rounded-full">
                  <span className="font-medium text-sm">Обычные окна</span>
                </div>
              </div>
            </div>

            {/* Table Body */}
            {comparisonData.map((row, idx) => (
              <div
                key={row.parameter}
                className={`grid grid-cols-3 items-center transition-colors hover:bg-red-50/30
                  ${idx !== comparisonData.length - 1 ? 'border-b border-gray-50' : ''}`}
              >
                <div className="p-5 pl-6">
                  <span className="font-medium text-gray-900">{row.parameter}</span>
                </div>
                <div className="p-5 text-center">
                  <div className="inline-flex items-center gap-2">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    <span className="text-gray-900 font-semibold text-sm">{row.rehau}</span>
                  </div>
                </div>
                <div className="p-5 text-center">
                  <div className="inline-flex items-center gap-2">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <X className="w-3.5 h-3.5 text-red-500" />
                    </div>
                    <span className="text-gray-500 text-sm">{row.ordinary}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
          {comparisonData.map((row) => (
            <div key={row.parameter} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className="text-sm font-semibold text-gray-900 mb-3">{row.parameter}</div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-green-50 rounded-xl p-3">
                  <div className="text-[10px] font-bold text-green-700 uppercase tracking-wide mb-1">REHAU</div>
                  <div className="text-sm font-semibold text-gray-900">{row.rehau}</div>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-1">Обычные</div>
                  <div className="text-sm text-gray-500">{row.ordinary}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Summary */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Экономия на отоплении
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Окна REHAU сохраняют до <strong className="text-gray-900">40% тепла</strong> больше, чем обычные.
                  Это значит меньшие счета за отопление каждый месяц в течение 50 лет.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Разница в цене — всего 15-20%
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  При небольшой разнице в цене вы получаете окна, которые прослужат
                  <strong className="text-gray-900"> в 2-3 раза дольше</strong> и обеспечат настоящий комфорт.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Visual comparison bar */}
        <div className="mt-12 bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
          <h3 className="text-center text-lg font-bold text-gray-900 mb-8">Наглядное сравнение</h3>
          <div className="space-y-6">
            {[
              { label: 'Теплоизоляция', rehau: 94, ordinary: 60 },
              { label: 'Шумоизоляция', rehau: 90, ordinary: 56 },
              { label: 'Долговечность', rehau: 100, ordinary: 40 },
              { label: 'Надёжность фурнитуры', rehau: 95, ordinary: 50 },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-sm font-medium text-gray-700 mb-2">
                  <span>{item.label}</span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-red-600 w-16">REHAU</span>
                    <div className="flex-1 bg-gray-100 rounded-full h-3 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-red-500 to-red-600 rounded-full transition-all duration-1000"
                        style={{ width: `${item.rehau}%` }}
                      />
                    </div>
                    <span className="text-xs font-bold text-gray-700 w-10 text-right">{item.rehau}%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400 w-16">Обычные</span>
                    <div className="flex-1 bg-gray-100 rounded-full h-3 overflow-hidden">
                      <div
                        className="h-full bg-gray-300 rounded-full transition-all duration-1000"
                        style={{ width: `${item.ordinary}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-400 w-10 text-right">{item.ordinary}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
