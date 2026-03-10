import { ShieldCheck, Wrench, Award } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-white">
      {/* Background atmospheric image overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/40" />
      </div>

      {/* Spacer for fixed header */}
      <div className="relative z-10 h-16 md:h-20" />

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-[calc(100vh-80px)] items-center px-6 md:px-12 lg:px-20">
        <div className="w-full max-w-2xl py-16 lg:py-24">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/80 px-4 py-1.5 text-xs font-medium text-gray-600 shadow-sm backdrop-blur-sm">
            <span className="inline-block h-2 w-2 rounded-full bg-[#E2001A]" />
            Официальный партнёр REHAU
          </div>

          <h1 className="mb-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-gray-900 md:text-5xl lg:text-6xl">
            Окна REHAU<br />
            <span className="text-[#E2001A]">с профессиональным</span><br />
            монтажом
          </h1>

          <p className="mb-10 max-w-lg text-lg leading-relaxed text-gray-500 md:text-xl">
            Тепло, тишина и комфорт в&nbsp;вашем доме на&nbsp;десятилетия.
            Устанавливаем окна с&nbsp;гарантией качества.
          </p>

          {/* 3 advantages */}
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:gap-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#E2001A]">
                <Award size={20} strokeWidth={2} />
              </div>
              <span className="text-sm font-medium text-gray-700">
                Оригинальный<br className="hidden sm:block" /> профиль REHAU
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#E2001A]">
                <Wrench size={20} strokeWidth={2} />
              </div>
              <span className="text-sm font-medium text-gray-700">
                Монтаж по<br className="hidden sm:block" /> технологии
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#E2001A]">
                <ShieldCheck size={20} strokeWidth={2} />
              </div>
              <span className="text-sm font-medium text-gray-700">
                Гарантия на<br className="hidden sm:block" /> установку
              </span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <a
              href="#calculator"
              className="inline-flex items-center justify-center rounded-xl bg-[#E2001A] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-red-200 transition hover:bg-[#c50017] hover:shadow-xl hover:shadow-red-200 active:scale-[0.98]"
            >
              Рассчитать стоимость
            </a>
            <a
              href="#calculator"
              className="inline-flex items-center justify-center rounded-xl border-2 border-gray-200 bg-white px-8 py-4 text-base font-semibold text-gray-700 transition hover:border-gray-300 hover:bg-gray-50 active:scale-[0.98]"
            >
              Вызвать замерщика
            </a>
          </div>
        </div>
      </div>

      {/* Subtle bottom fade */}
      <div className="absolute bottom-0 left-0 z-10 h-24 w-full bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
