import { useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight, Phone, Mail, MapPin, Clock, ArrowRight,
  Send, CheckCircle2, MessageCircle, Navigation, Building2
} from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    title: 'Телефон',
    value: '8 (800) 123-45-67',
    sub: 'Бесплатно по России',
    href: 'tel:+78001234567',
    color: 'bg-red-50 text-red-600',
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'info@rehau-okna.ru',
    sub: 'Ответим в течение часа',
    href: 'mailto:info@rehau-okna.ru',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: MapPin,
    title: 'Адрес',
    value: 'г. Москва, ул. Примерная, д. 1',
    sub: 'Офис и шоурум',
    href: '#map',
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: Clock,
    title: 'Время работы',
    value: 'Пн–Вс: 9:00–21:00',
    sub: 'Без выходных',
    href: undefined,
    color: 'bg-amber-50 text-amber-600',
  },
];

const reasons = [
  { icon: Navigation, title: 'Бесплатный замер', desc: 'Замерщик приедет в удобное время' },
  { icon: MessageCircle, title: 'Консультация', desc: 'Ответим на все вопросы об окнах' },
  { icon: Building2, title: 'Шоурум', desc: 'Посмотрите образцы профилей вживую' },
];

export default function KontaktyPage() {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Введите имя';
    if (!formData.phone.trim()) newErrors.phone = 'Введите телефон';
    else if (formData.phone.replace(/\D/g, '').length < 10) newErrors.phone = 'Некорректный номер';
    if (Object.keys(newErrors).length) { setErrors(newErrors); return; }
    setErrors({});
    setSubmitted(true);
  };

  const formatPhone = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 11);
    if (digits.length === 0) return '';
    let formatted = '+7';
    if (digits.length > 1) formatted += ' (' + digits.slice(1, 4);
    if (digits.length > 4) formatted += ') ' + digits.slice(4, 7);
    if (digits.length > 7) formatted += '-' + digits.slice(7, 9);
    if (digits.length > 9) formatted += '-' + digits.slice(9, 11);
    return formatted;
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-white pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
            <Link to="/" className="hover:text-red-600 transition">Главная</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-700 font-medium">Контакты</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left: Info */}
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                Свяжитесь <span className="text-[#E2001A]">с нами</span>
              </h1>
              <p className="text-lg text-gray-500 leading-relaxed mb-10 max-w-lg">
                Ответим на любые вопросы об окнах REHAU, рассчитаем стоимость 
                и организуем бесплатный замер.
              </p>

              {/* Contact cards */}
              <div className="grid sm:grid-cols-2 gap-4 mb-10">
                {contactInfo.map(item => (
                  <div key={item.title} className="group">
                    {item.href ? (
                      <a href={item.href} className="block bg-gray-50 rounded-xl p-5 hover:bg-white hover:shadow-lg hover:border-gray-200 border border-transparent transition-all">
                        <div className={`w-10 h-10 rounded-lg ${item.color} flex items-center justify-center mb-3`}>
                          <item.icon className="w-5 h-5" />
                        </div>
                        <div className="text-xs text-gray-400 mb-0.5">{item.title}</div>
                        <div className="text-sm font-bold text-gray-900">{item.value}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{item.sub}</div>
                      </a>
                    ) : (
                      <div className="bg-gray-50 rounded-xl p-5 border border-transparent">
                        <div className={`w-10 h-10 rounded-lg ${item.color} flex items-center justify-center mb-3`}>
                          <item.icon className="w-5 h-5" />
                        </div>
                        <div className="text-xs text-gray-400 mb-0.5">{item.title}</div>
                        <div className="text-sm font-bold text-gray-900">{item.value}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{item.sub}</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Reasons to visit */}
              <div className="space-y-4">
                {reasons.map(r => (
                  <div key={r.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0">
                      <r.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{r.title}</div>
                      <div className="text-sm text-gray-500">{r.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:sticky lg:top-28">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-xl shadow-gray-200/60 p-6 md:p-8">
                {!submitted ? (
                  <>
                    <div className="mb-6">
                      <h2 className="text-xl font-bold text-gray-900 mb-1">Оставить заявку</h2>
                      <p className="text-sm text-gray-500">Перезвоним в течение 15 минут</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      {/* Name */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Ваше имя</label>
                        <input
                          type="text"
                          placeholder="Иван"
                          value={formData.name}
                          onChange={e => { setFormData({ ...formData, name: e.target.value }); setErrors({ ...errors, name: '' }); }}
                          className={`w-full px-4 py-3.5 rounded-xl border bg-gray-50 text-sm focus:outline-none focus:ring-2 transition ${errors.name ? 'border-red-300 focus:ring-red-100 focus:border-red-400' : 'border-gray-200 focus:ring-red-100 focus:border-red-300'}`}
                        />
                        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Телефон</label>
                        <input
                          type="tel"
                          placeholder="+7 (___) ___-__-__"
                          value={formData.phone}
                          onChange={e => { setFormData({ ...formData, phone: formatPhone(e.target.value) }); setErrors({ ...errors, phone: '' }); }}
                          className={`w-full px-4 py-3.5 rounded-xl border bg-gray-50 text-sm focus:outline-none focus:ring-2 transition ${errors.phone ? 'border-red-300 focus:ring-red-100 focus:border-red-400' : 'border-gray-200 focus:ring-red-100 focus:border-red-300'}`}
                        />
                        {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Сообщение <span className="text-gray-400">(необязательно)</span></label>
                        <textarea
                          placeholder="Опишите ваш проект или задайте вопрос..."
                          value={formData.message}
                          onChange={e => setFormData({ ...formData, message: e.target.value })}
                          rows={4}
                          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-red-300 transition resize-none"
                        />
                      </div>

                      <button type="submit"
                        className="w-full flex items-center justify-center gap-2 bg-[#E2001A] text-white px-6 py-4 rounded-xl font-semibold hover:bg-[#c50017] transition shadow-lg shadow-red-200">
                        <Send className="w-4 h-4" />
                        Отправить заявку
                      </button>

                      <p className="text-[11px] text-gray-400 text-center leading-relaxed">
                        Нажимая кнопку, вы соглашаетесь с{' '}
                        <Link to="/privacy" className="text-red-500 hover:underline">политикой конфиденциальности</Link>
                      </p>
                    </form>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Заявка отправлена!</h3>
                    <p className="text-gray-500 mb-2">
                      Спасибо, <span className="font-semibold">{formData.name}</span>!
                    </p>
                    <p className="text-sm text-gray-400 mb-6">
                      Мы перезвоним на номер <span className="font-medium text-gray-600">{formData.phone}</span> в течение 15 минут
                    </p>
                    <button onClick={() => { setSubmitted(false); setFormData({ name: '', phone: '', message: '' }); }}
                      className="text-sm text-red-600 hover:underline font-medium">
                      Отправить ещё одну заявку
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section id="map" className="bg-[#f7f7f8] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Как нас <span className="text-red-600">найти</span>
            </h2>
            <p className="text-gray-500">Офис и шоурум в Москве</p>
          </div>

          <div className="grid lg:grid-cols-[1fr,auto] gap-6">
            {/* Map placeholder */}
            <div className="relative rounded-2xl overflow-hidden border border-gray-200 bg-white h-[400px] lg:h-[500px]">
              {/* Stylized map illustration */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-green-50 to-amber-50">
                {/* Streets grid */}
                <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  {/* Horizontal streets */}
                  <line x1="0" y1="25%" x2="100%" y2="25%" stroke="#e5e7eb" strokeWidth="8" />
                  <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#e5e7eb" strokeWidth="12" />
                  <line x1="0" y1="75%" x2="100%" y2="75%" stroke="#e5e7eb" strokeWidth="8" />
                  {/* Vertical streets */}
                  <line x1="20%" y1="0" x2="20%" y2="100%" stroke="#e5e7eb" strokeWidth="6" />
                  <line x1="45%" y1="0" x2="45%" y2="100%" stroke="#e5e7eb" strokeWidth="10" />
                  <line x1="70%" y1="0" x2="70%" y2="100%" stroke="#e5e7eb" strokeWidth="6" />
                  {/* Diagonal */}
                  <line x1="0" y1="100%" x2="100%" y2="0" stroke="#e5e7eb" strokeWidth="4" strokeDasharray="12 8" />
                  {/* Parks (green areas) */}
                  <rect x="5%" y="5%" width="12%" height="18%" rx="8" fill="#dcfce7" opacity="0.7" />
                  <rect x="75%" y="60%" width="20%" height="25%" rx="8" fill="#dcfce7" opacity="0.7" />
                  {/* Water */}
                  <path d="M0,85 Q25,78 50,85 Q75,92 100,85 L100,100 L0,100 Z" fill="#dbeafe" opacity="0.5" />
                </svg>

                {/* Buildings */}
                <div className="absolute top-[15%] left-[25%] w-16 h-12 bg-gray-200/60 rounded-md" />
                <div className="absolute top-[30%] left-[55%] w-20 h-10 bg-gray-200/60 rounded-md" />
                <div className="absolute top-[60%] left-[30%] w-14 h-16 bg-gray-200/60 rounded-md" />
                <div className="absolute top-[20%] left-[75%] w-12 h-14 bg-gray-200/60 rounded-md" />

                {/* Pin */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
                  <div className="relative">
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-3 bg-black/10 rounded-full blur-sm" />
                    <div className="w-10 h-10 bg-[#E2001A] rounded-full flex items-center justify-center shadow-lg shadow-red-300 animate-bounce relative z-10">
                      <MapPin className="w-5 h-5 text-white" fill="white" />
                    </div>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-transparent border-t-[#E2001A] z-10" />
                  </div>
                </div>

                {/* Label */}
                <div className="absolute top-[42%] left-1/2 translate-x-4 bg-white rounded-lg shadow-lg px-4 py-2">
                  <div className="text-xs font-bold text-gray-900">REHAU Окна</div>
                  <div className="text-[10px] text-gray-500">ул. Примерная, д. 1</div>
                </div>

                {/* Street labels */}
                <div className="absolute top-[48%] left-[8%] text-[10px] text-gray-400 font-medium -rotate-0">ул. Примерная</div>
                <div className="absolute top-[23%] left-[48%] text-[10px] text-gray-400 font-medium rotate-90">пр. Центральный</div>
              </div>

              {/* Map controls */}
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <div className="w-9 h-9 bg-white rounded-lg shadow flex items-center justify-center text-gray-600 text-lg font-bold">+</div>
                <div className="w-9 h-9 bg-white rounded-lg shadow flex items-center justify-center text-gray-600 text-lg font-bold">−</div>
              </div>
            </div>

            {/* Side info */}
            <div className="lg:w-72 space-y-4">
              <div className="bg-white rounded-xl p-5 border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-3">Офис и шоурум</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">г. Москва, ул. Примерная, д. 1, офис 101</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                    <div className="text-gray-600">
                      <div>Пн–Пт: 9:00–20:00</div>
                      <div>Сб–Вс: 10:00–18:00</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-3">Как добраться</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">М</div>
                    Метро «Примерная», 5 мин
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded bg-gray-200 text-gray-600 text-[10px] font-bold flex items-center justify-center">P</div>
                    Бесплатная парковка
                  </div>
                </div>
              </div>

              <a href="tel:+78001234567"
                className="flex items-center justify-center gap-2 bg-[#E2001A] text-white w-full py-3.5 rounded-xl font-semibold hover:bg-[#c50017] transition shadow-lg shadow-red-200">
                <Phone className="w-4 h-4" />
                Позвонить
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick links */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Полезные <span className="text-red-600">ссылки</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Каталог окон', desc: 'Виды окон и профилей REHAU', href: '/okna', color: 'bg-blue-50 hover:bg-blue-100 text-blue-700' },
              { title: 'Монтаж окон', desc: 'Технология профессиональной установки', href: '/montazh-okon', color: 'bg-green-50 hover:bg-green-100 text-green-700' },
              { title: 'Цены на окна', desc: 'Примеры цен и калькулятор', href: '/ceny-na-okna', color: 'bg-amber-50 hover:bg-amber-100 text-amber-700' },
              { title: 'Наши работы', desc: 'Реальные проекты с фото', href: '/projects', color: 'bg-red-50 hover:bg-red-100 text-red-700' },
            ].map(link => (
              <Link key={link.href} to={link.href}
                className={`${link.color} rounded-xl p-5 transition-colors group block`}>
                <h3 className="font-bold mb-1 flex items-center gap-2">
                  {link.title}
                  <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </h3>
                <p className="text-sm opacity-80">{link.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
