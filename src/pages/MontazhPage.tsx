import { Link } from 'react-router-dom';
import {
  ChevronRight, ArrowRight, Shield, CheckCircle2, AlertTriangle,
  Ruler, Layers, Droplets, Wind, ThermometerSun, Eye,
  Camera, Clock, Award, Wrench, BadgeCheck, Hammer
} from 'lucide-react';

const stages = [
  {
    num: '01',
    title: 'Подготовка проёма',
    desc: 'Демонтаж старого окна, очистка проёма от мусора и старой пены. Проверка геометрии проёма и выравнивание при необходимости.',
    duration: '30–60 мин',
    icon: Hammer,
    details: ['Аккуратный демонтаж', 'Очистка до основания', 'Проверка уровня'],
  },
  {
    num: '02',
    title: 'Установка рамы',
    desc: 'Установка оконной рамы по уровню с использованием монтажных клиньев. Фиксация рамы анкерными болтами с соблюдением допусков.',
    duration: '40–60 мин',
    icon: Ruler,
    details: ['Выставление по уровню', 'Анкерное крепление', 'Контроль зазоров'],
  },
  {
    num: '03',
    title: 'Пароизоляция',
    desc: 'Устройство внутреннего пароизоляционного слоя для защиты монтажного шва от влаги из помещения.',
    duration: '20–30 мин',
    icon: Droplets,
    details: ['Лента ПСУЛ', 'Пароизоляционная мембрана', 'Герметизация стыков'],
  },
  {
    num: '04',
    title: 'Запенивание',
    desc: 'Заполнение монтажного зазора профессиональной пеной с контролем заполнения. Используем пену с низким расширением для точной дозировки.',
    duration: '20–30 мин',
    icon: Layers,
    details: ['Профессиональная пена', 'Контроль заполнения', 'Без перерасхода'],
  },
  {
    num: '05',
    title: 'Гидроизоляция',
    desc: 'Устройство наружного гидроизоляционного слоя для защиты монтажного шва от осадков и ветра.',
    duration: '20–30 мин',
    icon: Wind,
    details: ['Диффузионная лента', 'Защита от осадков', 'Паропроницаемость'],
  },
  {
    num: '06',
    title: 'Установка стеклопакетов',
    desc: 'Навешивание створок, установка стеклопакетов в глухие части окна. Регулировка фурнитуры.',
    duration: '30–40 мин',
    icon: Eye,
    details: ['Навеска створок', 'Регулировка прижима', 'Проверка открывания'],
  },
  {
    num: '07',
    title: 'Установка отливов и подоконников',
    desc: 'Монтаж наружного отлива с уклоном и внутреннего подоконника. Герметизация примыканий.',
    duration: '30–40 мин',
    icon: Wrench,
    details: ['Отлив с уклоном', 'Подоконник по уровню', 'Герметизация'],
  },
  {
    num: '08',
    title: 'Финальная проверка',
    desc: 'Проверка работы створок, прижима, тепловизионный контроль. Уборка места монтажа и подписание акта.',
    duration: '20–30 мин',
    icon: CheckCircle2,
    details: ['Проверка всех механизмов', 'Контроль качества', 'Подписание акта'],
  },
];

const materials = [
  {
    name: 'Монтажная пена Soudal',
    desc: 'Профессиональная пена с низким расширением для точного заполнения монтажного зазора',
    img: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Лента ПСУЛ',
    desc: 'Предварительно сжатая уплотнительная лента для наружной гидроизоляции',
    img: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Пароизоляционная лента',
    desc: 'Внутренняя мембрана для защиты монтажного шва от проникновения влаги',
    img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Анкерные пластины',
    desc: 'Крепёжные элементы для надёжной фиксации оконной рамы в проёме',
    img: 'https://images.unsplash.com/photo-1530124566582-a45a7e3ff2e4?auto=format&fit=crop&w=300&q=80',
  },
];

const problems = [
  { title: 'Продувание', desc: 'Холодный воздух проникает через неплотный монтажный шов' },
  { title: 'Конденсат', desc: 'Влага скапливается на окне из-за нарушенной теплоизоляции' },
  { title: 'Промерзание', desc: 'Лёд на окне и откосах из-за мостиков холода' },
  { title: 'Перекос створки', desc: 'Окно плохо закрывается из-за неправильной установки рамы' },
];

export default function MontazhPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50 overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-red-50 rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/3" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
            <Link to="/" className="hover:text-[#E2001A] transition-colors">Главная</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-700 font-medium">Монтаж окон</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-red-50 text-[#E2001A] px-4 py-2 rounded-full text-sm font-medium mb-6">
                <BadgeCheck className="w-4 h-4" />
                Монтаж по ГОСТ
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Правильный
                <br />
                <span className="text-[#E2001A]">монтаж окон</span>
              </h1>
              <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-lg">
                95% проблем с окнами возникают из-за некачественной установки.
                Мы монтируем окна по технологии с трёхслойным монтажным швом и гарантией на работу.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/kontakty"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E2001A] px-7 py-4 text-base font-semibold text-white shadow-lg shadow-red-200 transition hover:bg-[#c50017] active:scale-[0.98]"
                >
                  Заказать монтаж
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/ceny-na-okna"
                  className="inline-flex items-center justify-center rounded-xl border-2 border-gray-200 bg-white px-7 py-4 text-base font-semibold text-gray-700 transition hover:border-gray-300 hover:bg-gray-50 active:scale-[0.98]"
                >
                  Узнать стоимость
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-gray-200/60">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
                  alt="Монтаж окон"
                  className="w-full h-[420px] object-cover"
                />
              </div>
              {/* Overlay stats */}
              <div className="absolute -bottom-6 left-6 right-6 bg-white rounded-2xl p-5 shadow-xl border border-gray-100">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-gray-900">5 <span className="text-base text-gray-400">лет</span></p>
                    <p className="text-xs text-gray-500 mt-0.5">гарантия на монтаж</p>
                  </div>
                  <div className="border-x border-gray-100">
                    <p className="text-2xl font-bold text-gray-900">500+</p>
                    <p className="text-xs text-gray-500 mt-0.5">установок</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">1 <span className="text-base text-gray-400">день</span></p>
                    <p className="text-xs text-gray-500 mt-0.5">стандартный монтаж</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Installation Matters */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Почему монтаж <span className="text-[#E2001A]">важнее</span> самого окна?
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Даже самое дорогое окно не будет работать правильно при некачественной установке.
                Большинство жалоб на окна — это жалобы на плохой монтаж.
              </p>

              <div className="bg-red-50 rounded-2xl p-6 mb-8 border border-red-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#E2001A] rounded-xl flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900 mb-1">95% проблем с окнами</p>
                    <p className="text-gray-600">
                      вызваны нарушением технологии монтажа, а не качеством профиля или стеклопакета
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {problems.map((p) => (
                  <div key={p.title} className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                    <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{p.title}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80"
                  alt="Неправильный монтаж окна"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              <div className="absolute top-6 right-6 bg-white rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                    <Camera className="w-5 h-5 text-[#E2001A]" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Фотоотчёт</p>
                    <p className="text-xs text-gray-500">каждого этапа</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Layer Technology */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Технология трёхслойного монтажного шва
            </h2>
            <p className="text-gray-500 text-lg max-w-3xl mx-auto">
              Мы используем технологию монтажа по ГОСТ, которая обеспечивает максимальную
              тепло- и звукоизоляцию на весь срок службы окна
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                layer: 'Наружный слой',
                title: 'Гидроизоляция',
                desc: 'Защищает монтажный шов от осадков и ветра, при этом пропускает пар наружу. Используем диффузионную ленту или ПСУЛ.',
                icon: Wind,
                color: 'from-blue-500 to-blue-600',
                bgColor: 'bg-blue-50',
              },
              {
                layer: 'Центральный слой',
                title: 'Теплоизоляция',
                desc: 'Монтажная пена заполняет зазор между рамой и проёмом, обеспечивая теплоизоляцию. Используем профессиональную пену.',
                icon: ThermometerSun,
                color: 'from-amber-500 to-orange-500',
                bgColor: 'bg-amber-50',
              },
              {
                layer: 'Внутренний слой',
                title: 'Пароизоляция',
                desc: 'Предотвращает попадание влаги из помещения в монтажный шов. Используем пароизоляционную ленту или мастику.',
                icon: Droplets,
                color: 'from-green-500 to-emerald-500',
                bgColor: 'bg-green-50',
              },
            ].map((layer, i) => (
              <div key={layer.title} className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-all group">
                <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${layer.color} text-white px-3 py-1.5 rounded-full text-xs font-bold mb-5`}>
                  Слой {i + 1}
                </div>
                <div className={`w-14 h-14 ${layer.bgColor} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <layer.icon className="w-7 h-7 text-gray-700" />
                </div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">{layer.layer}</p>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{layer.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{layer.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Installation Stages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Этапы монтажа
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Каждый этап контролируется мастером и фиксируется в фотоотчёте
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stages.map((stage) => (
              <div key={stage.num} className="relative p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-lg hover:border-gray-200 transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl font-black text-gray-100 group-hover:text-red-50 transition-colors">
                    {stage.num}
                  </span>
                  <div className="w-10 h-10 bg-white group-hover:bg-red-50 rounded-xl flex items-center justify-center transition-colors">
                    <stage.icon className="w-5 h-5 text-gray-400 group-hover:text-[#E2001A] transition-colors" />
                  </div>
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{stage.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{stage.desc}</p>
                <div className="space-y-1.5">
                  {stage.details.map((d) => (
                    <div key={d} className="flex items-center gap-2 text-xs text-gray-500">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0" />
                      {d}
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-1.5 text-xs text-gray-400">
                  <Clock className="w-3.5 h-3.5" />
                  {stage.duration}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Материалы для монтажа
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Используем только сертифицированные материалы ведущих производителей
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {materials.map((mat) => (
              <div key={mat.name} className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all group">
                <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                  <img
                    src={mat.img}
                    alt={mat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 mb-1.5">{mat.name}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{mat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Фото наших работ
            </h2>
            <p className="text-gray-500 text-lg">
              Реальные фотографии процесса монтажа
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
              'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=600&q=80',
              'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=600&q=80',
              'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
              'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=600&q=80',
              'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80',
            ].map((img, i) => (
              <div
                key={i}
                className={`rounded-2xl overflow-hidden group cursor-pointer ${
                  i === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
              >
                <img
                  src={img}
                  alt={`Монтаж окон - фото ${i + 1}`}
                  className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                    i === 0 ? 'h-[300px] md:h-full' : 'h-[200px] md:h-[250px]'
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Shield className="w-4 h-4" />
                  Гарантия качества
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Гарантия <span className="text-[#E2001A]">5 лет</span> на монтаж
                </h2>
                <p className="text-gray-500 text-lg leading-relaxed mb-8">
                  Мы уверены в качестве своей работы и предоставляем расширенную
                  гарантию на монтаж. Все условия фиксируются в договоре.
                </p>
                <div className="space-y-4">
                  {[
                    'Гарантийное обслуживание в течение 5 лет',
                    'Бесплатная регулировка фурнитуры',
                    'Выезд мастера при любой проблеме',
                    'Фотоотчёт каждого этапа монтажа',
                    'Акт выполненных работ',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '5', label: 'лет гарантии', sub: 'на монтаж', icon: Award },
                  { value: '10', label: 'лет гарантии', sub: 'на профиль', icon: Shield },
                  { value: '24ч', label: 'время отклика', sub: 'на заявку', icon: Clock },
                  { value: '∞', label: 'обслуживание', sub: 'бессрочно', icon: Wrench },
                ].map((g) => (
                  <div key={g.label + g.sub} className="bg-gray-50 rounded-2xl p-5 text-center">
                    <g.icon className="w-6 h-6 text-[#E2001A] mx-auto mb-3" />
                    <p className="text-3xl font-bold text-gray-900">{g.value}</p>
                    <p className="text-sm font-medium text-gray-700">{g.label}</p>
                    <p className="text-xs text-gray-400">{g.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-10 md:p-14 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#E2001A]/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#E2001A]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Закажите профессиональный монтаж
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
                Бесплатный замер, точный расчёт стоимости и монтаж по технологии
                с гарантией 5 лет
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  to="/kontakty"
                  className="inline-flex items-center justify-center gap-2 bg-[#E2001A] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#c50017] transition-colors shadow-lg shadow-red-900/30"
                >
                  Заказать монтаж
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="tel:+78001234567"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-colors border border-white/20"
                >
                  Позвонить
                </a>
              </div>

              {/* Internal links for SEO */}
              <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap justify-center gap-4 text-sm">
                <Link to="/okna" className="text-gray-500 hover:text-white transition-colors">Каталог окон →</Link>
                <Link to="/ceny-na-okna" className="text-gray-500 hover:text-white transition-colors">Цены на окна →</Link>
                <Link to="/projects" className="text-gray-500 hover:text-white transition-colors">Наши работы →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
