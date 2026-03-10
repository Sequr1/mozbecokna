import { useState } from 'react';
import { Calculator, ChevronDown, ArrowRight } from 'lucide-react';

const windowTypes = [
  { id: 'single', label: 'Одностворчатое', basePrice: 8500 },
  { id: 'double', label: 'Двустворчатое', basePrice: 13500 },
  { id: 'triple', label: 'Трёхстворчатое', basePrice: 18000 },
  { id: 'balcony', label: 'Балконный блок', basePrice: 22000 },
];

export default function CalculatorSection() {
  const [selectedType, setSelectedType] = useState(windowTypes[1]);
  const [width, setWidth] = useState(1400);
  const [height, setHeight] = useState(1300);
  const [withInstall, setWithInstall] = useState(true);
  const [calculated, setCalculated] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const areaFactor = (width * height) / (1400 * 1300);
  const basePrice = Math.round(selectedType.basePrice * areaFactor);
  const installPrice = withInstall ? Math.round(basePrice * 0.25) : 0;
  const totalPrice = basePrice + installPrice;

  const handleCalculate = () => {
    setCalculated(true);
  };

  return (
    <section id="calculator" className="relative bg-[#f7f7f8] py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6 md:px-12">
        {/* Section header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-medium text-gray-500 shadow-sm">
            <Calculator size={14} className="text-[#E2001A]" />
            Быстрый расчёт
          </div>
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
            Калькулятор стоимости
          </h2>
          <p className="mx-auto max-w-md text-base text-gray-500">
            Узнайте ориентировочную стоимость окон REHAU за&nbsp;30&nbsp;секунд
          </p>
        </div>

        {/* Calculator Card */}
        <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl shadow-gray-200/60">
          <div className="grid gap-0 md:grid-cols-[1fr,auto,1fr]">
            {/* Left: Inputs */}
            <div className="p-6 md:p-8">
              <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-gray-400">
                Параметры окна
              </h3>

              {/* Window type dropdown */}
              <div className="mb-5">
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Тип окна
                </label>
                <div className="relative">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex w-full items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-left text-sm font-medium text-gray-800 transition hover:border-gray-300 focus:border-[#E2001A] focus:outline-none focus:ring-2 focus:ring-red-100"
                  >
                    {selectedType.label}
                    <ChevronDown
                      size={16}
                      className={`text-gray-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {dropdownOpen && (
                    <div className="absolute left-0 top-full z-20 mt-1 w-full overflow-hidden rounded-xl border border-gray-100 bg-white shadow-lg">
                      {windowTypes.map((t) => (
                        <button
                          key={t.id}
                          className={`block w-full px-4 py-2.5 text-left text-sm transition hover:bg-gray-50 ${
                            selectedType.id === t.id
                              ? 'bg-red-50 font-semibold text-[#E2001A]'
                              : 'text-gray-700'
                          }`}
                          onClick={() => {
                            setSelectedType(t);
                            setDropdownOpen(false);
                            setCalculated(false);
                          }}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Width */}
              <div className="mb-5">
                <label className="mb-1.5 flex items-center justify-between text-sm font-medium text-gray-700">
                  Ширина
                  <span className="text-xs font-semibold text-[#E2001A]">{width} мм</span>
                </label>
                <input
                  type="range"
                  min={400}
                  max={3000}
                  step={50}
                  value={width}
                  onChange={(e) => {
                    setWidth(Number(e.target.value));
                    setCalculated(false);
                  }}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-gray-200 accent-[#E2001A]"
                />
                <div className="mt-1 flex justify-between text-[10px] text-gray-400">
                  <span>400 мм</span>
                  <span>3000 мм</span>
                </div>
              </div>

              {/* Height */}
              <div className="mb-5">
                <label className="mb-1.5 flex items-center justify-between text-sm font-medium text-gray-700">
                  Высота
                  <span className="text-xs font-semibold text-[#E2001A]">{height} мм</span>
                </label>
                <input
                  type="range"
                  min={400}
                  max={2500}
                  step={50}
                  value={height}
                  onChange={(e) => {
                    setHeight(Number(e.target.value));
                    setCalculated(false);
                  }}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-gray-200 accent-[#E2001A]"
                />
                <div className="mt-1 flex justify-between text-[10px] text-gray-400">
                  <span>400 мм</span>
                  <span>2500 мм</span>
                </div>
              </div>

              {/* Install toggle */}
              <div className="mb-6 flex items-center gap-3">
                <button
                  onClick={() => {
                    setWithInstall(!withInstall);
                    setCalculated(false);
                  }}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                    withInstall ? 'bg-[#E2001A]' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                      withInstall ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
                <span className="text-sm font-medium text-gray-700">Включить монтаж</span>
              </div>

              <button
                onClick={handleCalculate}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E2001A] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-200 transition hover:bg-[#c50017] active:scale-[0.98]"
              >
                Рассчитать
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Divider */}
            <div className="hidden w-px bg-gray-100 md:block" />
            <div className="h-px bg-gray-100 md:hidden" />

            {/* Right: Result */}
            <div className="flex flex-col items-center justify-center p-6 md:p-8">
              {!calculated ? (
                <div className="flex flex-col items-center text-center">
                  {/* Window illustration */}
                  <div className="mb-6 flex h-32 w-28 items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50">
                    <div className="flex h-20 w-16 flex-col rounded-md border-2 border-gray-300 bg-white">
                      <div className="flex flex-1">
                        <div className="flex-1 border-r border-gray-200" />
                        <div className="flex-1" />
                      </div>
                      <div className="h-px bg-gray-200" />
                      <div className="h-3" />
                    </div>
                  </div>
                  <p className="text-sm text-gray-400">
                    Настройте параметры<br />и нажмите «Рассчитать»
                  </p>
                </div>
              ) : (
                <div className="flex flex-col items-center text-center">
                  <div className="mb-2 text-sm font-medium text-gray-400">Ориентировочная цена</div>
                  <div className="mb-1 text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
                    {totalPrice.toLocaleString('ru-RU')}
                    <span className="ml-1 text-xl font-bold text-gray-400">₽</span>
                  </div>
                  <div className="mb-6 space-y-1 text-xs text-gray-400">
                    <div>Окно: {basePrice.toLocaleString('ru-RU')} ₽</div>
                    {withInstall && <div>Монтаж: {installPrice.toLocaleString('ru-RU')} ₽</div>}
                  </div>

                  <div className="mb-5 rounded-xl bg-red-50 px-5 py-3 text-center">
                    <p className="text-xs font-medium leading-relaxed text-[#E2001A]">
                      Получите точную стоимость<br />
                      после бесплатного замера
                    </p>
                  </div>

                  <button className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#E2001A] px-6 py-3 text-sm font-semibold text-[#E2001A] transition hover:bg-red-50 active:scale-[0.98]">
                    Заказать замер бесплатно
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
