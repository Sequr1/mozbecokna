import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight, ArrowRight, MapPin, Calendar, Layers, Star,
  SlidersHorizontal, X, Eye, Clock, CheckCircle2
} from 'lucide-react';

interface Project {
  id: number;
  title: string;
  location: string;
  type: string;
  profile: string;
  count: string;
  duration: string;
  date: string;
  description: string;
  review?: { name: string; text: string; rating: number };
  tags: string[];
  imageBefore: string;
  imageAfter: string;
  category: 'apartment' | 'house' | 'office' | 'balcony';
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Квартира в ЖК «Солнечный»',
    location: 'Москва, Марьино',
    type: 'Двустворчатые окна',
    profile: 'REHAU Delight',
    count: '5 окон + балконный блок',
    duration: '1 день',
    date: 'Март 2024',
    description: 'Полная замена окон в трёхкомнатной квартире. Клиент отметил значительное снижение шума с улицы и улучшение теплоизоляции.',
    review: {
      name: 'Алексей М.',
      text: 'Отличная работа! Окна установили за один день, всё чисто и аккуратно. Шум с дороги практически не слышен.',
      rating: 5,
    },
    tags: ['Новостройка', 'REHAU Delight', '5 камер'],
    imageBefore: 'https://images.unsplash.com/photo-1585128903994-9788298932a4?w=800&h=600&fit=crop',
    imageAfter: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
    category: 'apartment',
  },
  {
    id: 2,
    title: 'Загородный дом в Подольске',
    location: 'Подольск, КП «Лесной»',
    type: 'Панорамные окна',
    profile: 'REHAU Intelio',
    count: '12 окон + 2 двери',
    duration: '3 дня',
    date: 'Февраль 2024',
    description: 'Остекление двухэтажного дома премиальным профилем. Панорамные окна в гостиной, энергосберегающие стеклопакеты.',
    review: {
      name: 'Сергей В.',
      text: 'Дом преобразился! Панорамные окна — это совсем другой уровень жизни. Зимой тепло, летом не жарко.',
      rating: 5,
    },
    tags: ['Загородный дом', 'Панорамное', 'Intelio'],
    imageBefore: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=600&fit=crop',
    imageAfter: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
    category: 'house',
  },
  {
    id: 3,
    title: 'Офис на Тверской',
    location: 'Москва, Тверская',
    type: 'Шумозащитные окна',
    profile: 'REHAU Grazio',
    count: '8 окон',
    duration: '1 день',
    date: 'Январь 2024',
    description: 'Замена окон в офисном помещении. Главная задача — максимальная шумоизоляция от оживлённой улицы.',
    tags: ['Офис', 'Шумоизоляция', 'Grazio'],
    imageBefore: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
    imageAfter: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop',
    category: 'office',
  },
  {
    id: 4,
    title: 'Балкон под ключ',
    location: 'Москва, Бутово',
    type: 'Остекление балкона',
    profile: 'REHAU Blitz',
    count: '6 секций',
    duration: '1 день',
    date: 'Декабрь 2023',
    description: 'Тёплое остекление балкона с утеплением и отделкой. Балкон стал полноценной частью квартиры.',
    review: {
      name: 'Мария К.',
      text: 'Балкон теперь как отдельная комната! Сделали всё быстро и качественно. Рекомендую!',
      rating: 5,
    },
    tags: ['Балкон', 'Под ключ', 'Blitz'],
    imageBefore: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=600&fit=crop',
    imageAfter: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
    category: 'balcony',
  },
  {
    id: 5,
    title: 'Квартира в сталинке',
    location: 'Москва, Кутузовский пр.',
    type: 'Нестандартные окна',
    profile: 'REHAU Delight',
    count: '4 окна',
    duration: '2 дня',
    date: 'Ноябрь 2023',
    description: 'Замена деревянных окон на пластиковые с сохранением архитектурного облика фасада. Нестандартные размеры проёмов.',
    review: {
      name: 'Елена П.',
      text: 'Наконец-то в квартире тепло! Старые деревянные окна продувались. Теперь красота и комфорт.',
      rating: 5,
    },
    tags: ['Сталинка', 'Нестандарт', 'Delight'],
    imageBefore: 'https://images.unsplash.com/photo-1585128903994-9788298932a4?w=800&h=600&fit=crop',
    imageAfter: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop',
    category: 'apartment',
  },
  {
    id: 6,
    title: 'Коттедж в Красногорске',
    location: 'Красногорск',
    type: 'Панорамное остекление',
    profile: 'REHAU Intelio',
    count: '15 окон + входная группа',
    duration: '4 дня',
    date: 'Октябрь 2023',
    description: 'Полное остекление нового коттеджа. Французские окна, панорамный выход на террасу, входная группа с тёплым профилем.',
    tags: ['Коттедж', 'Панорамное', 'Intelio'],
    imageBefore: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
    imageAfter: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
    category: 'house',
  },
];

const categories = [
  { id: 'all', label: 'Все проекты' },
  { id: 'apartment', label: 'Квартиры' },
  { id: 'house', label: 'Дома' },
  { id: 'office', label: 'Офисы' },
  { id: 'balcony', label: 'Балконы' },
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showAfter, setShowAfter] = useState<Record<number, boolean>>({});

  const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter);

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-white pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
            <Link to="/" className="hover:text-red-600 transition">Главная</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-700 font-medium">Наши работы</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <CheckCircle2 className="w-4 h-4" />
              Реальные проекты
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              Наши <span className="text-[#E2001A]">работы</span>
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed max-w-2xl">
              Каждый проект — это реальная история. Смотрите фото до и после установки окон REHAU 
              с профессиональным монтажом.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { val: '500+', label: 'Завершённых проектов' },
              { val: '12 лет', label: 'Опыта работы' },
              { val: '98%', label: 'Довольных клиентов' },
              { val: '4.9★', label: 'Средняя оценка' },
            ].map(s => (
              <div key={s.label} className="bg-gray-50 rounded-xl p-4 text-center">
                <div className="text-2xl font-extrabold text-gray-900">{s.val}</div>
                <div className="text-xs text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter + Gallery */}
      <section className="py-16 bg-[#f7f7f8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3 mb-10">
            <SlidersHorizontal className="w-4 h-4 text-gray-400" />
            {categories.map(c => (
              <button key={c.id} onClick={() => setFilter(c.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${filter === c.id ? 'bg-[#E2001A] text-white shadow-lg shadow-red-200' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}>
                {c.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(project => (
              <div key={project.id}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl hover:border-gray-300 transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedProject(project)}>
                {/* Image with before/after */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={showAfter[project.id] ? project.imageAfter : project.imageBefore}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <button
                      onClick={e => { e.stopPropagation(); setShowAfter(p => ({ ...p, [project.id]: false })); }}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition ${!showAfter[project.id] ? 'bg-white text-gray-900 shadow' : 'bg-black/40 text-white'}`}>
                      До
                    </button>
                    <button
                      onClick={e => { e.stopPropagation(); setShowAfter(p => ({ ...p, [project.id]: true })); }}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition ${showAfter[project.id] ? 'bg-white text-gray-900 shadow' : 'bg-black/40 text-white'}`}>
                      После
                    </button>
                  </div>
                  <div className="absolute top-3 right-3">
                    <div className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                      <Eye className="w-4 h-4 text-gray-700" />
                    </div>
                  </div>
                  {project.review && (
                    <div className="absolute bottom-3 right-3 bg-amber-400 text-white px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <Star className="w-3 h-3" fill="white" />
                      {project.review.rating}.0
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-red-600 transition">
                    {project.title}
                  </h3>
                  <div className="space-y-1.5 mb-3">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin className="w-3.5 h-3.5 text-gray-400" />
                      {project.location}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Layers className="w-3.5 h-3.5 text-gray-400" />
                      {project.count}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock className="w-3.5 h-3.5 text-gray-400" />
                      Монтаж за {project.duration}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map(t => (
                      <span key={t} className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}>
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}>
            <div className="relative">
              <img src={selectedProject.imageAfter} alt="" className="w-full h-64 md:h-80 object-cover rounded-t-2xl" />
              <button onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition">
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-4 flex gap-2">
                {selectedProject.tags.map(t => (
                  <span key={t} className="px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-semibold">{t}</span>
                ))}
              </div>
            </div>
            <div className="p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedProject.title}</h2>
              <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-6">
                <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{selectedProject.location}</span>
                <span className="flex items-center gap-1.5"><Layers className="w-4 h-4" />{selectedProject.profile}</span>
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{selectedProject.date}</span>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="text-xs text-gray-400 mb-1">Тип работы</div>
                  <div className="font-semibold text-gray-900">{selectedProject.type}</div>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="text-xs text-gray-400 mb-1">Объём</div>
                  <div className="font-semibold text-gray-900">{selectedProject.count}</div>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="text-xs text-gray-400 mb-1">Срок монтажа</div>
                  <div className="font-semibold text-gray-900">{selectedProject.duration}</div>
                </div>
              </div>

              <p className="text-gray-600 leading-relaxed mb-6">{selectedProject.description}</p>

              {/* Before / After */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <div className="text-xs font-semibold text-gray-400 uppercase mb-2">До</div>
                  <img src={selectedProject.imageBefore} alt="До" className="w-full h-40 object-cover rounded-xl" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-green-600 uppercase mb-2">После</div>
                  <img src={selectedProject.imageAfter} alt="После" className="w-full h-40 object-cover rounded-xl" />
                </div>
              </div>

              {selectedProject.review && (
                <div className="bg-amber-50 rounded-xl p-5 border border-amber-100">
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: selectedProject.review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400" fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-gray-700 italic mb-3">«{selectedProject.review.text}»</p>
                  <div className="text-sm font-semibold text-gray-900">{selectedProject.review.name}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Хотите такой же <span className="text-red-600">результат</span>?
          </h2>
          <p className="text-gray-500 mb-8 max-w-lg mx-auto">
            Оставьте заявку на бесплатный замер и получите точный расчёт стоимости для вашего объекта
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/kontakty"
              className="inline-flex items-center justify-center gap-2 bg-[#E2001A] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#c50017] transition shadow-lg shadow-red-200">
              Бесплатный замер <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/ceny-na-okna"
              className="inline-flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl font-semibold hover:border-gray-300 transition">
              Посмотреть цены
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm">
            <Link to="/okna" className="text-gray-400 hover:text-red-600 transition">Каталог окон →</Link>
            <Link to="/montazh-okon" className="text-gray-400 hover:text-red-600 transition">Технология монтажа →</Link>
            <Link to="/blog" className="text-gray-400 hover:text-red-600 transition">Полезные статьи →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
