import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight, ArrowRight, Check, Maximize2, Calculator,
  ChevronDown, TrendingDown, ShieldCheck, Ruler, Layers, Sun,
  Volume2, Settings, Award, HelpCircle
} from 'lucide-react';

/* ───── data ───── */
const windowTypes = [
  { id: 'single', label: 'Одностворчатое', basePrice: 8500 },
  { id: 'double', label: 'Двустворчатое', basePrice: 13500 },
  { id: 'triple', label: 'Трёхстворчатое', basePrice: 18000 },
  { id: 'balcony', label: 'Балконный блок', basePrice: 22000 },
];

interface PriceCard {
  id: string;
  name: string;
  desc: string;
  dims: string;
  img: string;
  features: string[];
  popular?: boolean;
  profiles: { name: string; price: number }[];
}

const cards: PriceCard[] = [
  {
    id: 'single', name: 'Одностворчатое окно', desc: 'Кухня, ванная, небольшие помещения',
    dims: '600×900 мм', img: '🪟',
    features: ['Поворотно-откидное', 'Двухкамерный стеклопакет', 'Подоконник'],
    profiles: [
      { name: 'REHAU Blitz', price: 8900 },
      { name: 'REHAU Grazio', price: 11200 },
      { name: 'REHAU Delight', price: 13500 },
      { name: 'REHAU Intelio', price: 16800 },
    ],
  },
  {
    id: 'double', name: 'Двустворчатое окно', desc: 'Жилые комнаты, спальни', popular: true,
    dims: '1200×1400 мм', img: '🪟',
    features: ['Поворотно-откидное', 'Двухкамерный стеклопакет', 'Подоконник', 'Москитная сетка'],
    profiles: [
      { name: 'REHAU Blitz', price: 12900 },
      { name: 'REHAU Grazio', price: 16400 },
      { name: 'REHAU Delight', price: 19800 },
      { name: 'REHAU Intelio', price: 24200 },
    ],
  },
  {
    id: 'triple', name: 'Трёхстворчатое окно', desc: 'Гостиные, панорамные проёмы',
    dims: '2100×1400 мм', img: '🪟',
    features: ['2 глухие + 1 откидная', 'Двухкамерный стеклопакет', 'Подоконник', 'Москитная сетка', 'Усиленный армир.'],
    profiles: [
      { name: 'REHAU Blitz', price: 17500 },
      { name: 'REHAU Grazio', price: 22400 },
      { name: 'REHAU Delight', price: 27200 },
      { name: 'REHAU Intelio', price: 33500 },
    ],
  },
  {
    id: 'balcony', name: 'Балконный блок', desc: 'Дверь + окно для выхода на балкон',
    dims: '2100×2100 мм', img: '🚪',
    features: ['Балконная дверь', 'Поворотно-откидное окно', 'Двухкамерный стеклопакет', 'Подоконник и порог', 'Москитная сетка'],
    profiles: [
      { name: 'REHAU Blitz', price: 18500 },
      { name: 'REHAU Grazio', price: 23200 },
      { name: 'REHAU Delight', price: 27800 },
      { name: 'REHAU Intelio', price: 34600 },
    ],
  },
];

const factors = [
  { icon: Ruler, title: 'Размеры проёма', text: 'Чем больше окно, тем выше стоимость профиля и стеклопакета' },
  { icon: Layers, title: 'Тип профиля', text: 'От бюджетного Blitz до премиального Intelio — разница до 2×' },
  { icon: Sun, title: 'Стеклопакет', text: 'Энергосберегающее, мультифункциональное или шумозащитное стекло' },
  { icon: Volume2, title: 'Фурнитура', text: 'Базовая, противовзломная или скрытая фурнитура' },
  { icon: Settings, title: 'Доп. опции', text: 'Москитные сетки, жалюзи, детские замки, вентиляционные клапаны' },
  { icon: Award, title: 'Этажность', text: 'Работа на высоких этажах может потребовать дополнительного оборудования' },
];

const fullTable = [
  { param: 'Одностворчатое окно (600×900)', blitz: '8 900', grazio: '11 200', delight: '13 500', intelio: '16 800' },
  { param: 'Двустворчатое окно (1200×1400)', blitz: '12 900', grazio: '16 400', delight: '19 800', intelio: '24 200' },
  { param: 'Трёхстворчатое (2100×1400)', blitz: '17 500', grazio: '22 400', delight: '27 200', intelio: '33 500' },
  { param: 'Балконный блок (2100×2100)', blitz: '18 500', grazio: '23 200', delight: '27 800', intelio: '34 600' },
  { param: 'Монтаж (стандартный)', blitz: '3 500', grazio: '3 500', delight: '4 000', intelio: '4 500' },
  { param: 'Подоконник (п.м.)', blitz: '900', grazio: '900', delight: '1 200', intelio: '1 500' },
  { param: 'Откосы (п.м.)', blitz: '800', grazio: '800', delight: '1 000', intelio: '1 200' },
  { param: 'Москитная сетка', blitz: '800', grazio: '800', delight: '1 000', intelio: '1 200' },
];

/* ───── component ───── */
export default function CenyPage() {
  const [selectedProfiles, setSelectedProfiles] = useState<Record<string, number>>({
    single: 0, double: 0, triple: 0, balcony: 0,
  });
  const [calcType, setCalcType] = useState(windowTypes[1]);
  const [width, setWidth] = useState(1400);
  const [height, setHeight] = useState(1300);
  const [withInstall, setWithInstall] = useState(true);
  const [calculated, setCalculated] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const areaFactor = (width * height) / (1400 * 1300);
  const basePrice = Math.round(calcType.basePrice * areaFactor);
  const installPrice = withInstall ? Math.round(basePrice * 0.25) : 0;
  const totalPrice = basePrice + installPrice;

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative bg-white pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
            <Link to="/" className="hover:text-red-600 transition">Главная</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-700 font-medium">Цены на окна</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <TrendingDown className="w-4 h-4" />
                Прозрачное ценообразование
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                Цены на окна <span className="text-[#E2001A]">REHAU</span>
              </h1>
              <p className="text-lg text-gray-500 mb-8 max-w-xl leading-relaxed">
                Ориентировочные цены на пластиковые окна REHAU с монтажом и без. 
                Точная стоимость&nbsp;— после бесплатного замера.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#calculator" className="inline-flex items-center gap-2 bg-[#E2001A] text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-[#c50017] transition shadow-lg shadow-red-200">
                  Рассчитать стоимость <ArrowRight className="w-4 h-4" />
                </a>
                <a href="#table" className="inline-flex items-center gap-2 border-2 border-gray-200 text-gray-700 px-7 py-3.5 rounded-xl font-semibold hover:border-gray-300 transition">
                  Таблица цен
                </a>
              </div>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { val: 'от 8 900 ₽', label: 'Одностворчатое окно', color: 'bg-red-50 text-red-700' },
                { val: 'от 12 900 ₽', label: 'Двустворчатое окно', color: 'bg-blue-50 text-blue-700' },
                { val: 'от 17 500 ₽', label: 'Трёхстворчатое окно', color: 'bg-emerald-50 text-emerald-700' },
                { val: 'от 18 500 ₽', label: 'Балконный блок', color: 'bg-amber-50 text-amber-700' },
              ].map((s) => (
                <div key={s.label} className={`${s.color} rounded-2xl p-5`}>
                  <div className="text-2xl font-extrabold mb-1">{s.val}</div>
                  <div className="text-sm font-medium opacity-80">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Price Cards ── */}
      <section className="py-20 bg-[#f7f7f8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Примеры <span className="text-red-600">цен</span> на окна
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Стандартная комплектация: профиль REHAU, двухкамерный стеклопакет, немецкая фурнитура
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((c) => {
              const idx = selectedProfiles[c.id] ?? 0;
              const price = c.profiles[idx].price;
              return (
                <div key={c.id} className={`relative rounded-2xl border-2 bg-white overflow-hidden transition-all duration-300 ${c.popular ? 'border-red-500 shadow-xl shadow-red-500/10' : 'border-gray-200 hover:border-gray-300 hover:shadow-lg'}`}>
                  {c.popular && (
                    <div className="bg-red-600 text-white text-center text-xs font-semibold py-1.5">Самый популярный</div>
                  )}
                  <div className={`p-6 ${c.popular ? '' : 'pt-6'}`}>
                    <div className="flex items-center justify-center mb-4">
                      <div className={`w-20 h-20 rounded-xl flex items-center justify-center text-4xl ${c.popular ? 'bg-red-50' : 'bg-gray-50'}`}>
                        {c.img}
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 text-center mb-1">{c.name}</h3>
                    <p className="text-xs text-gray-400 text-center mb-1">{c.desc}</p>
                    <div className="flex items-center justify-center gap-1 text-xs text-gray-400 mb-4">
                      <Maximize2 className="w-3 h-3" />{c.dims}
                    </div>

                    {/* profile selector */}
                    <div className="mb-4">
                      <div className="grid grid-cols-2 gap-1 bg-gray-100 rounded-lg p-1">
                        {c.profiles.map((p, pi) => (
                          <button key={p.name} onClick={() => setSelectedProfiles(prev => ({ ...prev, [c.id]: pi }))}
                            className={`text-[10px] py-1.5 rounded-md font-medium transition ${idx === pi ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                            {p.name.replace('REHAU ', '')}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="text-center mb-4">
                      <span className="text-xs text-gray-400">от </span>
                      <span className={`text-3xl font-extrabold ${c.popular ? 'text-red-600' : 'text-gray-900'}`}>
                        {price.toLocaleString('ru-RU')}
                      </span>
                      <span className="text-sm text-gray-400"> ₽</span>
                    </div>

                    <div className="space-y-2 mb-5">
                      {c.features.map(f => (
                        <div key={f} className="flex items-center gap-2">
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${c.popular ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                            <Check className="w-2.5 h-2.5" />
                          </div>
                          <span className="text-xs text-gray-600">{f}</span>
                        </div>
                      ))}
                    </div>

                    <a href="#calculator"
                      className={`w-full py-3 rounded-xl font-semibold text-sm transition flex items-center justify-center gap-2 ${c.popular ? 'bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-500/25' : 'bg-gray-900 text-white hover:bg-gray-800'}`}>
                      Рассчитать <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Calculator ── */}
      <section id="calculator" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Calculator className="w-4 h-4" />
              Онлайн-расчёт
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Калькулятор <span className="text-red-600">стоимости</span>
            </h2>
            <p className="text-gray-500 max-w-md mx-auto">
              Узнайте ориентировочную стоимость окон REHAU за 30 секунд
            </p>
          </div>

          <div className="max-w-3xl mx-auto overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl shadow-gray-200/60">
            <div className="grid gap-0 md:grid-cols-[1fr,auto,1fr]">
              {/* left */}
              <div className="p-6 md:p-8">
                <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-gray-400">Параметры окна</h3>
                {/* type */}
                <div className="mb-5">
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">Тип окна</label>
                  <div className="relative">
                    <button onClick={() => setDropdownOpen(!dropdownOpen)}
                      className="flex w-full items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-left text-sm font-medium text-gray-800 transition hover:border-gray-300">
                      {calcType.label}
                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {dropdownOpen && (
                      <div className="absolute left-0 top-full z-20 mt-1 w-full rounded-xl border border-gray-100 bg-white shadow-lg overflow-hidden">
                        {windowTypes.map(t => (
                          <button key={t.id}
                            className={`block w-full px-4 py-2.5 text-left text-sm transition hover:bg-gray-50 ${calcType.id === t.id ? 'bg-red-50 font-semibold text-[#E2001A]' : 'text-gray-700'}`}
                            onClick={() => { setCalcType(t); setDropdownOpen(false); setCalculated(false); }}>
                            {t.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                {/* width */}
                <div className="mb-5">
                  <label className="mb-1.5 flex items-center justify-between text-sm font-medium text-gray-700">
                    Ширина <span className="text-xs font-semibold text-[#E2001A]">{width} мм</span>
                  </label>
                  <input type="range" min={400} max={3000} step={50} value={width}
                    onChange={e => { setWidth(+e.target.value); setCalculated(false); }}
                    className="h-2 w-full cursor-pointer appearance-none rounded-full bg-gray-200 accent-[#E2001A]" />
                  <div className="mt-1 flex justify-between text-[10px] text-gray-400"><span>400</span><span>3000</span></div>
                </div>
                {/* height */}
                <div className="mb-5">
                  <label className="mb-1.5 flex items-center justify-between text-sm font-medium text-gray-700">
                    Высота <span className="text-xs font-semibold text-[#E2001A]">{height} мм</span>
                  </label>
                  <input type="range" min={400} max={2500} step={50} value={height}
                    onChange={e => { setHeight(+e.target.value); setCalculated(false); }}
                    className="h-2 w-full cursor-pointer appearance-none rounded-full bg-gray-200 accent-[#E2001A]" />
                  <div className="mt-1 flex justify-between text-[10px] text-gray-400"><span>400</span><span>2500</span></div>
                </div>
                {/* install */}
                <div className="mb-6 flex items-center gap-3">
                  <button onClick={() => { setWithInstall(!withInstall); setCalculated(false); }}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${withInstall ? 'bg-[#E2001A]' : 'bg-gray-300'}`}>
                    <span className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${withInstall ? 'translate-x-5' : ''}`} />
                  </button>
                  <span className="text-sm font-medium text-gray-700">Включить монтаж</span>
                </div>
                <button onClick={() => setCalculated(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E2001A] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-200 transition hover:bg-[#c50017]">
                  Рассчитать <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="hidden w-px bg-gray-100 md:block" />
              <div className="h-px bg-gray-100 md:hidden" />
              {/* right */}
              <div className="flex flex-col items-center justify-center p-6 md:p-8">
                {!calculated ? (
                  <div className="flex flex-col items-center text-center">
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
                    <p className="text-sm text-gray-400">Настройте параметры<br />и нажмите «Рассчитать»</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center text-center">
                    <div className="mb-2 text-sm font-medium text-gray-400">Ориентировочная цена</div>
                    <div className="mb-1 text-4xl font-extrabold text-gray-900 md:text-5xl">
                      {totalPrice.toLocaleString('ru-RU')}<span className="ml-1 text-xl font-bold text-gray-400">₽</span>
                    </div>
                    <div className="mb-6 space-y-1 text-xs text-gray-400">
                      <div>Окно: {basePrice.toLocaleString('ru-RU')} ₽</div>
                      {withInstall && <div>Монтаж: {installPrice.toLocaleString('ru-RU')} ₽</div>}
                    </div>
                    <div className="mb-5 rounded-xl bg-red-50 px-5 py-3 text-center">
                      <p className="text-xs font-medium leading-relaxed text-[#E2001A]">
                        Получите точную стоимость<br />после бесплатного замера
                      </p>
                    </div>
                    <button className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#E2001A] px-6 py-3 text-sm font-semibold text-[#E2001A] transition hover:bg-red-50">
                      Заказать замер бесплатно
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Full Price Table ── */}
      <section id="table" className="py-20 bg-[#f7f7f8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Таблица <span className="text-red-600">стоимости</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Сравните цены на окна REHAU в зависимости от модели профиля
            </p>
          </div>

          {/* desktop table */}
          <div className="hidden md:block overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left py-4 px-6 font-semibold text-gray-600">Позиция</th>
                  <th className="py-4 px-4 font-semibold text-gray-600 text-center">Blitz</th>
                  <th className="py-4 px-4 font-semibold text-gray-600 text-center">Grazio</th>
                  <th className="py-4 px-4 font-semibold text-center text-red-600 bg-red-50">Delight ★</th>
                  <th className="py-4 px-4 font-semibold text-gray-600 text-center">Intelio</th>
                </tr>
              </thead>
              <tbody>
                {fullTable.map((row, i) => (
                  <tr key={i} className={`border-t border-gray-100 ${i % 2 === 0 ? '' : 'bg-gray-50/50'}`}>
                    <td className="py-3.5 px-6 font-medium text-gray-700">{row.param}</td>
                    <td className="py-3.5 px-4 text-center text-gray-600">{row.blitz} ₽</td>
                    <td className="py-3.5 px-4 text-center text-gray-600">{row.grazio} ₽</td>
                    <td className="py-3.5 px-4 text-center font-semibold text-red-700 bg-red-50/50">{row.delight} ₽</td>
                    <td className="py-3.5 px-4 text-center text-gray-600">{row.intelio} ₽</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* mobile cards */}
          <div className="md:hidden space-y-4">
            {fullTable.map((row, i) => (
              <div key={i} className="bg-white rounded-xl p-4 border border-gray-200">
                <div className="font-medium text-gray-800 mb-3">{row.param}</div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <div className="text-[10px] text-gray-400 mb-0.5">Blitz</div>
                    <div className="font-semibold">{row.blitz} ₽</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <div className="text-[10px] text-gray-400 mb-0.5">Grazio</div>
                    <div className="font-semibold">{row.grazio} ₽</div>
                  </div>
                  <div className="bg-red-50 rounded-lg p-2 text-center">
                    <div className="text-[10px] text-red-400 mb-0.5">Delight ★</div>
                    <div className="font-semibold text-red-700">{row.delight} ₽</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <div className="text-[10px] text-gray-400 mb-0.5">Intelio</div>
                    <div className="font-semibold">{row.intelio} ₽</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-gray-400 mt-6">
            * Цены указаны в рублях, включая НДС. Актуальны на {new Date().toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })}.
          </p>
        </div>
      </section>

      {/* ── Factors ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <HelpCircle className="w-4 h-4" />
              Полезно знать
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Что влияет на <span className="text-red-600">стоимость</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              6 основных факторов, определяющих итоговую цену ваших окон
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {factors.map((f, i) => (
              <div key={i} className="group bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-lg hover:border-gray-200 border border-transparent transition-all">
                <div className="w-12 h-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center mb-4 group-hover:bg-red-600 group-hover:text-white transition-colors">
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <ShieldCheck className="w-12 h-12 text-red-500 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Узнайте точную стоимость<br />после бесплатного замера
          </h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">
            Замерщик приедет в удобное время, рассчитает точную стоимость с учётом всех особенностей вашего проёма
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/kontakty" className="inline-flex items-center justify-center gap-2 bg-[#E2001A] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#c50017] transition shadow-lg shadow-red-900/30">
              Вызвать замерщика <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="tel:+78001234567" className="inline-flex items-center justify-center gap-2 border-2 border-white/20 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition">
              8 (800) 123-45-67
            </a>
          </div>
          {/* cross links */}
          <div className="mt-12 flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/okna" className="text-gray-400 hover:text-white transition">Каталог окон →</Link>
            <Link to="/montazh-okon" className="text-gray-400 hover:text-white transition">Монтаж окон →</Link>
            <Link to="/projects" className="text-gray-400 hover:text-white transition">Наши работы →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
