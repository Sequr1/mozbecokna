import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, Thermometer, Volume2, Timer, ChevronRight,
  CheckCircle2, ArrowRight, Layers, Eye, Wind, Sun,
  Maximize2, Lock, Sparkles, BadgeCheck
} from 'lucide-react';

const windowTypes = [
  {
    id: 'single',
    title: 'Одностворчатое',
    desc: 'Для кухни, санузла, небольших комнат',
    size: '600×900 мм',
    price: 'от 8 500 ₽',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&w=600&q=80',
    features: ['1 створка', 'Поворотно-откидное', 'Компактное'],
  },
  {
    id: 'double',
    title: 'Двустворчатое',
    desc: 'Стандартное решение для жилых комнат',
    size: '1300×1400 мм',
    price: 'от 14 200 ₽',
    img: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=600&q=80',
    features: ['2 створки', 'Поворотно-откидное', 'Популярное'],
    popular: true,
  },
  {
    id: 'triple',
    title: 'Трёхстворчатое',
    desc: 'Для больших проёмов и гостиных',
    size: '2050×1400 мм',
    price: 'от 19 800 ₽',
    img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=600&q=80',
    features: ['3 створки', 'Панорамный вид', 'Для больших комнат'],
  },
  {
    id: 'balcony',
    title: 'Балконный блок',
    desc: 'Окно + балконная дверь',
    size: '2100×2100 мм',
    price: 'от 22 500 ₽',
    img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
    features: ['Окно + дверь', 'Полная герметичность', 'Максимум света'],
  },
];

const profiles = [
  {
    name: 'REHAU Blitz',
    chambers: 3,
    depth: 60,
    glassChambers: 2,
    noise: 30,
    heat: 0.70,
    warranty: 20,
    level: 'Базовый',
    color: 'from-gray-400 to-gray-500',
    desc: 'Надёжное решение для стандартных условий',
  },
  {
    name: 'REHAU Grazio',
    chambers: 5,
    depth: 70,
    glassChambers: 3,
    noise: 36,
    heat: 0.85,
    warranty: 30,
    level: 'Оптимальный',
    color: 'from-blue-500 to-blue-600',
    popular: true,
    desc: 'Баланс цены и характеристик, самый популярный выбор',
  },
  {
    name: 'REHAU Delight',
    chambers: 5,
    depth: 70,
    glassChambers: 3,
    noise: 39,
    heat: 0.92,
    warranty: 40,
    level: 'Премиальный',
    color: 'from-red-500 to-red-600',
    desc: 'Максимальный комфорт с увеличенным световым проёмом',
  },
  {
    name: 'REHAU Intelio',
    chambers: 6,
    depth: 86,
    glassChambers: 3,
    noise: 45,
    heat: 1.05,
    warranty: 50,
    level: 'Топ',
    color: 'from-amber-500 to-amber-600',
    desc: 'Максимальная энергоэффективность для суровых зим',
  },
];

const subPages = [
  {
    href: '/okna-rehau',
    title: 'Окна REHAU',
    desc: 'Полный каталог профильных систем REHAU с описанием характеристик',
    icon: BadgeCheck,
  },
  {
    href: '/plastikovye-okna',
    title: 'Пластиковые окна',
    desc: 'Всё о современных пластиковых окнах: материалы, технологии, выбор',
    icon: Layers,
  },
  {
    href: '/okna-dlya-kvartiry',
    title: 'Окна для квартиры',
    desc: 'Подбор окон для квартиры: шумоизоляция, энергосбережение, безопасность',
    icon: Maximize2,
  },
  {
    href: '/okna-dlya-doma',
    title: 'Окна для дома',
    desc: 'Решения для частного дома: нестандартные размеры, панорамное остекление',
    icon: Sun,
  },
];

export default function OknaPage() {
  const [activeProfile, setActiveProfile] = useState(1);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-50 rounded-full blur-3xl opacity-40 -translate-y-1/2 translate-x-1/3" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
            <Link to="/" className="hover:text-[#E2001A] transition-colors">Главная</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-700 font-medium">Окна</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-red-50 text-[#E2001A] px-4 py-2 rounded-full text-sm font-medium mb-6">
                <BadgeCheck className="w-4 h-4" />
                Официальный партнёр REHAU
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Окна <span className="text-[#E2001A]">REHAU</span>
                <br />для вашего дома
              </h1>
              <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-lg">
                Широкий выбор оконных систем от мирового лидера. Подберём оптимальное
                решение под ваши задачи и бюджет.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/ceny-na-okna"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E2001A] px-7 py-4 text-base font-semibold text-white shadow-lg shadow-red-200 transition hover:bg-[#c50017] active:scale-[0.98]"
                >
                  Узнать цены
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/kontakty"
                  className="inline-flex items-center justify-center rounded-xl border-2 border-gray-200 bg-white px-7 py-4 text-base font-semibold text-gray-700 transition hover:border-gray-300 hover:bg-gray-50 active:scale-[0.98]"
                >
                  Бесплатный замер
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-gray-200/60">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
                  alt="Окна REHAU в интерьере"
                  className="w-full h-[400px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">500+</p>
                    <p className="text-sm text-gray-500">проектов выполнено</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Window Types */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Виды окон
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Подберите подходящий тип окна для вашего помещения
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {windowTypes.map((wt) => (
              <div
                key={wt.id}
                className={`relative rounded-2xl border-2 overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1 group ${
                  wt.popular ? 'border-[#E2001A]' : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                {wt.popular && (
                  <div className="absolute top-3 right-3 z-10 bg-[#E2001A] text-white text-xs font-bold px-3 py-1 rounded-full">
                    Популярное
                  </div>
                )}
                <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                  <img
                    src={wt.img}
                    alt={wt.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{wt.title}</h3>
                  <p className="text-sm text-gray-500 mb-3">{wt.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {wt.features.map((f) => (
                      <span key={f} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                        {f}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs text-gray-400">{wt.size}</p>
                      <p className="text-xl font-bold text-gray-900">{wt.price}</p>
                    </div>
                    <Link
                      to="/ceny-na-okna"
                      className="text-sm font-semibold text-[#E2001A] hover:underline flex items-center gap-1"
                    >
                      Подробнее
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Profile Comparison */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Сравнение профилей REHAU
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Выберите профильную систему, подходящую под ваши задачи и бюджет
            </p>
          </div>

          {/* Profile tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {profiles.map((p, i) => (
              <button
                key={p.name}
                onClick={() => setActiveProfile(i)}
                className={`px-5 py-3 rounded-xl text-sm font-semibold transition-all ${
                  activeProfile === i
                    ? 'bg-[#E2001A] text-white shadow-lg shadow-red-200'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300'
                }`}
              >
                {p.name}
                {p.popular && activeProfile !== i && (
                  <span className="ml-2 text-xs bg-red-50 text-[#E2001A] px-2 py-0.5 rounded-full">
                    Хит
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Active profile detail */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${profiles[activeProfile].color} text-white px-4 py-2 rounded-full text-sm font-bold mb-6`}>
                  {profiles[activeProfile].level}
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-3">
                  {profiles[activeProfile].name}
                </h3>
                <p className="text-gray-500 text-lg mb-8">
                  {profiles[activeProfile].desc}
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Layers className="w-4 h-4 text-[#E2001A]" />
                      <span className="text-sm font-medium text-gray-700">Камеры</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{profiles[activeProfile].chambers}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Maximize2 className="w-4 h-4 text-[#E2001A]" />
                      <span className="text-sm font-medium text-gray-700">Глубина</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{profiles[activeProfile].depth} мм</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Volume2 className="w-4 h-4 text-[#E2001A]" />
                      <span className="text-sm font-medium text-gray-700">Шумоизоляция</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{profiles[activeProfile].noise} дБ</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Thermometer className="w-4 h-4 text-[#E2001A]" />
                      <span className="text-sm font-medium text-gray-700">Теплоизоляция</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{profiles[activeProfile].heat} м²·°С/Вт</p>
                  </div>
                </div>
              </div>

              {/* Visual bars comparison */}
              <div className="space-y-6">
                <h4 className="text-lg font-bold text-gray-900 mb-4">Характеристики</h4>
                {[
                  { label: 'Теплоизоляция', icon: Thermometer, values: [55, 72, 80, 95] },
                  { label: 'Шумоизоляция', icon: Volume2, values: [60, 75, 82, 95] },
                  { label: 'Взломостойкость', icon: Lock, values: [50, 70, 85, 90] },
                  { label: 'Светопроницаемость', icon: Eye, values: [70, 75, 90, 85] },
                  { label: 'Долговечность', icon: Timer, values: [65, 80, 85, 95] },
                  { label: 'Герметичность', icon: Wind, values: [60, 78, 85, 95] },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <stat.icon className="w-4 h-4 text-gray-400" />
                        <span className="text-sm font-medium text-gray-700">{stat.label}</span>
                      </div>
                      <span className="text-sm font-bold text-gray-900">{stat.values[activeProfile]}%</span>
                    </div>
                    <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#E2001A] to-red-400 rounded-full transition-all duration-700 ease-out"
                        style={{ width: `${stat.values[activeProfile]}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* All profiles comparison table */}
          <div className="mt-12 bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left px-6 py-4 font-semibold text-gray-700">Характеристика</th>
                    {profiles.map((p) => (
                      <th key={p.name} className="text-center px-4 py-4 font-semibold text-gray-700">
                        {p.name.replace('REHAU ', '')}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { label: 'Камеры профиля', key: 'chambers' },
                    { label: 'Монтажная глубина', key: 'depth', suffix: ' мм' },
                    { label: 'Камеры стеклопакета', key: 'glassChambers' },
                    { label: 'Шумоизоляция', key: 'noise', suffix: ' дБ' },
                    { label: 'Теплоизоляция', key: 'heat', suffix: ' м²·°С/Вт' },
                    { label: 'Срок службы', key: 'warranty', suffix: ' лет' },
                  ].map((row) => (
                    <tr key={row.label} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-3.5 font-medium text-gray-700">{row.label}</td>
                      {profiles.map((p) => (
                        <td key={p.name} className="text-center px-4 py-3.5 text-gray-600">
                          {(p as any)[row.key]}{row.suffix || ''}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Thermometer, title: 'Сохраняет тепло', desc: 'До 40% экономии на отоплении благодаря многокамерному профилю', color: 'bg-orange-50 text-orange-600' },
              { icon: Volume2, title: 'Блокирует шум', desc: 'Снижение уровня шума до 45 дБ — тишина даже у шоссе', color: 'bg-blue-50 text-blue-600' },
              { icon: Shield, title: 'Защищает дом', desc: 'Противовзломная фурнитура и усиленный профиль', color: 'bg-green-50 text-green-600' },
              { icon: Sparkles, title: 'Выглядит стильно', desc: 'Элегантный дизайн с увеличенным световым проёмом', color: 'bg-purple-50 text-purple-600' },
            ].map((b) => (
              <div key={b.title} className="p-6 rounded-2xl border border-gray-100 hover:shadow-lg hover:border-gray-200 transition-all group">
                <div className={`w-14 h-14 rounded-2xl ${b.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <b.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{b.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sub-pages Navigation */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Подробнее о наших окнах
            </h2>
            <p className="text-gray-500 text-lg">
              Узнайте больше о конкретных решениях
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {subPages.map((sp) => (
              <Link
                key={sp.href}
                to={sp.href}
                className="flex items-start gap-5 p-6 bg-white rounded-2xl border border-gray-100 hover:shadow-lg hover:border-[#E2001A]/20 transition-all group"
              >
                <div className="w-14 h-14 shrink-0 bg-red-50 rounded-2xl flex items-center justify-center group-hover:bg-[#E2001A] transition-colors">
                  <sp.icon className="w-6 h-6 text-[#E2001A] group-hover:text-white transition-colors" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-[#E2001A] transition-colors flex items-center gap-2">
                    {sp.title}
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                  </h3>
                  <p className="text-sm text-gray-500">{sp.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-r from-[#E2001A] to-red-700 rounded-3xl p-10 md:p-14 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Не знаете, какие окна выбрать?
              </h2>
              <p className="text-red-100 text-lg mb-8 max-w-xl mx-auto">
                Закажите бесплатный замер — наш специалист приедет, всё измерит
                и поможет подобрать оптимальное решение
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  to="/kontakty"
                  className="inline-flex items-center justify-center gap-2 bg-white text-[#E2001A] px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-colors"
                >
                  Заказать замер
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="tel:+78001234567"
                  className="inline-flex items-center justify-center gap-2 bg-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/30 transition-colors border border-white/30"
                >
                  Позвонить
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
