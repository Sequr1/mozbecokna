import { useState } from 'react';
import { MapPin, Calendar, Maximize2, ChevronLeft, ChevronRight, X } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  location: string;
  windows: string;
  duration: string;
  imageBefore: string;
  imageAfter: string;
  tags: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Квартира в новостройке',
    description: 'Полная замена окон в трёхкомнатной квартире. Установлены окна REHAU Grazio с энергосберегающим стеклопакетом.',
    location: 'ЖК «Солнечный»',
    windows: '5 окон + балконный блок',
    duration: 'Монтаж за 1 день',
    imageBefore: 'https://images.unsplash.com/photo-1504615755583-2916b52192a3?w=800&h=600&fit=crop',
    imageAfter: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&h=600&fit=crop',
    tags: ['REHAU Grazio', 'Новостройка', 'Энергосбережение'],
  },
  {
    id: 2,
    title: 'Остекление загородного дома',
    description: 'Панорамное остекление гостиной и стандартные окна REHAU Delight для спален. Тёплый монтаж с пароизоляцией.',
    location: 'Коттеджный посёлок',
    windows: '12 окон',
    duration: 'Монтаж за 2 дня',
    imageBefore: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=600&fit=crop',
    imageAfter: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
    tags: ['REHAU Delight', 'Загородный дом', 'Панорамные'],
  },
  {
    id: 3,
    title: 'Квартира на шумной улице',
    description: 'Замена старых деревянных окон на REHAU Intelio с шумозащитным стеклопакетом. Снижение шума на 42 дБ.',
    location: 'Центр города',
    windows: '3 окна REHAU Intelio',
    duration: 'Монтаж за 1 день',
    imageBefore: 'https://images.unsplash.com/photo-1459535653751-d571815e906b?w=800&h=600&fit=crop',
    imageAfter: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop',
    tags: ['REHAU Intelio', 'Шумоизоляция', 'Старый фонд'],
  },
  {
    id: 4,
    title: 'Балкон под ключ',
    description: 'Остекление и утепление балкона в панельном доме. Установлена раздвижная система REHAU с тёплым остеклением.',
    location: 'Спальный район',
    windows: 'Балконное остекление 6 м',
    duration: 'Монтаж за 1 день',
    imageBefore: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&h=600&fit=crop',
    imageAfter: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
    tags: ['Балкон', 'Утепление', 'Раздвижная система'],
  },
];

export default function OurWorksSection() {
  const [activeProject, setActiveProject] = useState(0);
  const [showAfter, setShowAfter] = useState<Record<number, boolean>>({});
  const [lightbox, setLightbox] = useState<{ projectId: number; isAfter: boolean } | null>(null);

  const toggleBeforeAfter = (id: number) => {
    setShowAfter((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const nextProject = () => {
    setActiveProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setActiveProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section id="works" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-red-50 text-red-600 text-sm font-medium rounded-full mb-4">
            Портфолио
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Наши <span className="text-red-600">работы</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Реальные проекты наших клиентов. Каждый объект — это профессиональный монтаж
            и качественные окна REHAU.
          </p>
        </div>

        {/* Featured Project — large */}
        <div className="mb-12">
          <div className="bg-gray-50 rounded-3xl overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Image with Before/After */}
              <div className="relative group h-[400px] lg:h-[500px] overflow-hidden">
                <img
                  src={
                    showAfter[projects[activeProject].id]
                      ? projects[activeProject].imageAfter
                      : projects[activeProject].imageBefore
                  }
                  alt={projects[activeProject].title}
                  className="w-full h-full object-cover transition-all duration-700"
                />
                {/* Before/After toggle */}
                <div className="absolute bottom-6 left-6 flex items-center gap-2">
                  <button
                    onClick={() => toggleBeforeAfter(projects[activeProject].id)}
                    className="px-5 py-2.5 bg-white/95 backdrop-blur-sm rounded-full shadow-lg
                             text-sm font-semibold text-gray-800 hover:bg-white transition-all"
                  >
                    {showAfter[projects[activeProject].id] ? '✦ После' : '◻ До'}
                  </button>
                  <button
                    onClick={() => toggleBeforeAfter(projects[activeProject].id)}
                    className="px-4 py-2.5 bg-red-600/90 backdrop-blur-sm rounded-full shadow-lg
                             text-sm font-medium text-white hover:bg-red-600 transition-all"
                  >
                    {showAfter[projects[activeProject].id] ? 'Показать до' : 'Показать после'}
                  </button>
                </div>
                {/* Expand button */}
                <button
                  onClick={() =>
                    setLightbox({
                      projectId: projects[activeProject].id,
                      isAfter: !!showAfter[projects[activeProject].id],
                    })
                  }
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full
                           flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Maximize2 className="w-4 h-4 text-gray-700" />
                </button>
              </div>

              {/* Project Details */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex flex-wrap gap-2 mb-6">
                  {projects[activeProject].tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white text-gray-600 text-xs font-medium rounded-full border border-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  {projects[activeProject].title}
                </h3>
                <p className="text-gray-500 mb-8 leading-relaxed">
                  {projects[activeProject].description}
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-red-600" />
                    </div>
                    <span className="font-medium">{projects[activeProject].location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
                      <Maximize2 className="w-5 h-5 text-red-600" />
                    </div>
                    <span className="font-medium">{projects[activeProject].windows}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-red-600" />
                    </div>
                    <span className="font-medium">{projects[activeProject].duration}</span>
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center gap-4">
                  <button
                    onClick={prevProject}
                    className="w-12 h-12 border-2 border-gray-200 rounded-full flex items-center justify-center
                             hover:border-red-600 hover:text-red-600 transition-colors text-gray-600"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="text-sm text-gray-400 font-medium">
                    {activeProject + 1} / {projects.length}
                  </span>
                  <button
                    onClick={nextProject}
                    className="w-12 h-12 border-2 border-gray-200 rounded-full flex items-center justify-center
                             hover:border-red-600 hover:text-red-600 transition-colors text-gray-600"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Thumbnail Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {projects.map((project, idx) => (
            <button
              key={project.id}
              onClick={() => setActiveProject(idx)}
              className={`relative rounded-2xl overflow-hidden h-32 md:h-40 group transition-all duration-300
                ${idx === activeProject ? 'ring-3 ring-red-600 ring-offset-2' : 'ring-1 ring-gray-200 hover:ring-gray-400'}`}
            >
              <img
                src={project.imageAfter}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute bottom-3 left-3 text-white text-xs md:text-sm font-medium">
                {project.title}
              </span>
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '500+', label: 'Выполненных проектов' },
            { value: '12 лет', label: 'Опыт работы' },
            { value: '98%', label: 'Довольных клиентов' },
            { value: '1 день', label: 'Средний срок монтажа' },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-6 bg-gray-50 rounded-2xl">
              <div className="text-2xl md:text-3xl font-bold text-red-600 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full
                     flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={
              lightbox.isAfter
                ? projects.find((p) => p.id === lightbox.projectId)?.imageAfter
                : projects.find((p) => p.id === lightbox.projectId)?.imageBefore
            }
            alt="Увеличенное фото"
            className="max-w-full max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
