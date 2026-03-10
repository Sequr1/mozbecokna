import { Ruler, Layers, ShieldCheck, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    icon: Ruler,
    step: '01',
    title: 'Замер проёма',
    description:
      'Точные замеры с учётом всех особенностей стен, откосов и подоконника. Ошибка даже в 5 мм может привести к проблемам.',
  },
  {
    icon: Layers,
    step: '02',
    title: 'Подготовка проёма',
    description:
      'Демонтаж старого окна, зачистка и выравнивание проёма. Устанавливаем опорные колодки по уровню.',
  },
  {
    icon: ShieldCheck,
    step: '03',
    title: 'Монтаж по технологии',
    description:
      'Трёхслойный монтажный шов: пароизоляция, утеплитель, гидроизоляция. Всё по ГОСТ 30971-2012.',
  },
  {
    icon: CheckCircle2,
    step: '04',
    title: 'Финишная отделка',
    description:
      'Установка откосов, подоконника и отлива. Регулировка фурнитуры. Проверка герметичности и работоспособности.',
  },
];

export default function MontageSection() {
  return (
    <section className="relative bg-[#f7f7f8] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        {/* Section header */}
        <div className="mb-16 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-medium text-gray-500 shadow-sm">
            <span className="inline-block h-2 w-2 rounded-full bg-[#E2001A]" />
            Ключевое преимущество
          </div>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
            Самое важное — <span className="text-[#E2001A]">правильный монтаж</span>
          </h2>
          <p className="text-base leading-relaxed text-gray-500">
            Большинство проблем с окнами возникает из&#8209;за неправильной установки:
            продувание, конденсат, промерзание. Мы устанавливаем окна строго по&nbsp;технологии
            с&nbsp;трёхслойным монтажным швом.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr,1fr]">
          {/* Left: Installation scheme / image */}
          <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg shadow-gray-200/60">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
              alt="Процесс монтажа окон"
              className="h-full min-h-[320px] w-full object-cover"
            />
            {/* Overlay caption */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
              <div className="rounded-xl bg-white/10 px-5 py-3 backdrop-blur-md">
                <p className="text-sm font-medium leading-relaxed text-white">
                  <span className="font-bold text-red-300">95% проблем с окнами</span> —
                  это результат некачественного монтажа, а не дефект профиля
                </p>
              </div>
            </div>
          </div>

          {/* Right: Steps */}
          <div className="flex flex-col gap-5">
            {steps.map((s) => (
              <div
                key={s.step}
                className="group flex gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:border-red-100 hover:shadow-md"
              >
                {/* Step number */}
                <div className="flex flex-col items-center">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#E2001A] transition group-hover:bg-[#E2001A] group-hover:text-white">
                    <s.icon size={22} strokeWidth={1.8} />
                  </div>
                  <span className="mt-2 text-[10px] font-bold tracking-wider text-gray-300">
                    {s.step}
                  </span>
                </div>
                {/* Content */}
                <div>
                  <h4 className="mb-1 text-base font-bold text-gray-900">{s.title}</h4>
                  <p className="text-sm leading-relaxed text-gray-500">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom guarantee bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl bg-white p-6 shadow-sm sm:flex-row md:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-[#E2001A]">
              <ShieldCheck size={28} strokeWidth={1.5} />
            </div>
            <div>
              <h4 className="text-base font-bold text-gray-900">Гарантия на монтаж — 5 лет</h4>
              <p className="text-sm text-gray-500">
                Отвечаем за каждый установленный элемент
              </p>
            </div>
          </div>
          <a
            href="#calculator"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#E2001A] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-200 transition hover:bg-[#c50017] active:scale-[0.98]"
          >
            Рассчитать с монтажом
          </a>
        </div>
      </div>
    </section>
  );
}
