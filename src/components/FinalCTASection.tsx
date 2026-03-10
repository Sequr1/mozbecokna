import { useState } from 'react';
import { ArrowRight, Phone, User, CheckCircle2, Shield, Clock, MapPin } from 'lucide-react';

export default function FinalCTASection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && phone.trim()) {
      setSubmitted(true);
    }
  };

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, '');
    if (digits.length <= 1) return digits.length === 1 ? `+7 (${digits}` : '+7 (';
    if (digits.length <= 4) return `+7 (${digits.slice(1)}`;
    if (digits.length <= 7) return `+7 (${digits.slice(1, 4)}) ${digits.slice(4)}`;
    if (digits.length <= 9) return `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
    return `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9, 11)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (raw === '' || raw === '+') {
      setPhone('');
      return;
    }
    setPhone(formatPhone(raw));
  };

  return (
    <section id="cta" className="relative py-20 md:py-28 bg-gray-900 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/5 rounded-full blur-3xl" />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Text */}
          <div>
            <div className="inline-flex items-center gap-2 bg-red-600/20 text-red-400 px-4 py-2 rounded-full text-sm font-medium mb-8 border border-red-600/30">
              <Phone className="w-4 h-4" />
              Оставьте заявку
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Бесплатный замер
              <br />
              и точный расчёт
              <br />
              <span className="text-red-500">стоимости окон</span>
            </h2>

            <p className="text-gray-400 text-lg mb-10 max-w-md">
              Замерщик приедет в удобное для вас время, рассчитает точную стоимость
              и поможет подобрать оптимальное решение
            </p>

            {/* Benefits */}
            <div className="space-y-4 mb-10">
              {[
                { icon: Clock, text: 'Замер в течение 24 часов' },
                { icon: Shield, text: 'Ни к чему не обязывает' },
                { icon: MapPin, text: 'Выезд по всему городу' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-red-400" />
                  </div>
                  <span className="text-gray-300">{text}</span>
                </div>
              ))}
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Или позвоните нам</p>
                <p className="text-xl font-bold text-white">+7 (495) 123-45-67</p>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div>
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl shadow-black/20">
              {!submitted ? (
                <>
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Phone className="w-8 h-8 text-red-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      Получить расчёт
                    </h3>
                    <p className="text-gray-500 text-sm">
                      Оставьте контакты — перезвоним за 5 минут
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Ваше имя
                      </label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Как к вам обращаться?"
                          className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Телефон
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="tel"
                          value={phone}
                          onChange={handlePhoneChange}
                          placeholder="+7 (___) ___-__-__"
                          className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                        />
                      </div>
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="w-full bg-red-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-red-700 transition-all shadow-lg shadow-red-500/25 flex items-center justify-center gap-2 mt-2"
                    >
                      Получить расчёт
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </form>

                  {/* Privacy */}
                  <p className="text-xs text-gray-400 text-center mt-4">
                    Нажимая кнопку, вы соглашаетесь с{' '}
                    <span className="text-red-500 cursor-pointer hover:underline">
                      политикой конфиденциальности
                    </span>
                  </p>

                  {/* Trust signals */}
                  <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-gray-100">
                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                      <Shield className="w-3.5 h-3.5" />
                      Данные защищены
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                      <Clock className="w-3.5 h-3.5" />
                      Ответ за 5 минут
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Заявка отправлена!
                  </h3>
                  <p className="text-gray-500 mb-2">
                    Спасибо, {name}! Мы перезвоним вам
                    <br />в течение 5 минут.
                  </p>
                  <p className="text-sm text-gray-400">
                    На номер {phone}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}
