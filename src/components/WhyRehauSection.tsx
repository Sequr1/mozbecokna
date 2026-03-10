import { Thermometer, Volume2, Lock, Timer } from 'lucide-react';

const advantages = [
  {
    icon: Thermometer,
    title: 'Теплоизоляция',
    description:
      'Многокамерный профиль REHAU сохраняет тепло даже в самые суровые морозы. Экономия на отоплении до 40%.',
  },
  {
    icon: Volume2,
    title: 'Шумоизоляция',
    description:
      'Специальная конструкция профиля и стеклопакета снижает уличный шум до 45 дБ. Тишина и покой в вашем доме.',
  },
  {
    icon: Lock,
    title: 'Надёжная фурнитура',
    description:
      'Немецкая фурнитура обеспечивает плавное открывание, плотное прилегание и защиту от взлома.',
  },
  {
    icon: Timer,
    title: 'Долговечность',
    description:
      'Срок службы профиля REHAU — более 60 лет. Окна не желтеют, не деформируются и не требуют покраски.',
  },
];

export default function WhyRehauSection() {
  return (
    <section className="relative bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        {/* Section header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-1.5 text-xs font-medium text-gray-500 shadow-sm">
            <span className="inline-block h-2 w-2 rounded-full bg-[#E2001A]" />
            Качество мирового уровня
          </div>
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
            Почему окна <span className="text-[#E2001A]">REHAU</span>
          </h2>
          <p className="mx-auto max-w-lg text-base text-gray-500">
            Немецкие технологии, проверенные миллионами установок по&nbsp;всему миру
          </p>
        </div>

        {/* Top: Profile Image */}
        <div className="relative mb-14 overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="grid items-center gap-0 md:grid-cols-2">
            {/* Image side */}
            <div className="relative h-64 md:h-80">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&w=800&q=80"
                alt="Профиль REHAU"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-gray-50/80 md:block hidden" />
            </div>
            {/* Text side */}
            <div className="p-8 md:p-12">
              <h3 className="mb-3 text-2xl font-bold text-gray-900">
                Оригинальный профиль REHAU
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-gray-500">
                Мы используем только сертифицированный профиль REHAU напрямую от&nbsp;производителя.
                Каждое окно проходит контроль качества на&nbsp;всех этапах производства.
              </p>
              <div className="flex flex-wrap gap-2">
                {['5–6 камер', 'Класс A', 'RAL сертификат', 'Eco-friendly'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-gray-600 shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4 advantage cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((adv) => (
            <div
              key={adv.title}
              className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:border-red-100 hover:shadow-lg hover:shadow-red-100/40"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#E2001A] transition group-hover:bg-[#E2001A] group-hover:text-white">
                <adv.icon size={22} strokeWidth={1.8} />
              </div>
              <h4 className="mb-2 text-lg font-bold text-gray-900">{adv.title}</h4>
              <p className="text-sm leading-relaxed text-gray-500">{adv.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
