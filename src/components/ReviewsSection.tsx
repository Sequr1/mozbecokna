import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, Play } from 'lucide-react';

interface Review {
  id: number;
  name: string;
  location: string;
  avatar: string;
  rating: number;
  text: string;
  project: string;
  date: string;
  hasVideo?: boolean;
  photoUrl?: string;
}

const reviews: Review[] = [
  {
    id: 1,
    name: 'Анна Петрова',
    location: 'ЖК «Солнечный»',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    rating: 5,
    text: 'Заменили все окна в квартире на REHAU Grazio. Разница колоссальная — стало намного тише, зимой нет сквозняков. Монтажники работали аккуратно, убрали за собой весь мусор. Очень довольна результатом!',
    project: '5 окон REHAU Grazio',
    date: 'Март 2024',
    photoUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&h=400&fit=crop',
  },
  {
    id: 2,
    name: 'Михаил Козлов',
    location: 'Загородный дом',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    rating: 5,
    text: 'Остекление загородного дома — 14 окон, включая панорамные. Ребята приехали точно в срок, всё сделали за 2 дня. Качество монтажа отличное, все швы аккуратные. Зимой в доме стало заметно теплее.',
    project: '14 окон REHAU Delight',
    date: 'Февраль 2024',
    hasVideo: true,
    photoUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop',
  },
  {
    id: 3,
    name: 'Елена Смирнова',
    location: 'Центр города',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
    rating: 5,
    text: 'Живём на оживлённой улице, шум машин не давал спать. После установки REHAU Intelio с шумозащитным стеклопакетом — как будто переехали за город. Тишина невероятная! Спасибо за профессиональную работу.',
    project: '3 окна REHAU Intelio',
    date: 'Январь 2024',
    photoUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop',
  },
  {
    id: 4,
    name: 'Дмитрий Волков',
    location: 'Спальный район',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    rating: 5,
    text: 'Заказывал остекление балкона. Замерщик приехал бесплатно, подсказал оптимальное решение. Цена оказалась ниже, чем у конкурентов. Балкон теперь тёплый, используем как кабинет круглый год.',
    project: 'Балконное остекление 6 м',
    date: 'Декабрь 2023',
    photoUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop',
  },
  {
    id: 5,
    name: 'Ольга Новикова',
    location: 'ЖК «Парковый»',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face',
    rating: 5,
    text: 'Уже второй раз обращаюсь — сначала ставили окна в старой квартире, теперь в новой. Качество неизменно высокое. Нравится, что можно отследить весь процесс и все этапы прозрачные.',
    project: '4 окна REHAU Grazio',
    date: 'Ноябрь 2023',
  },
];

export default function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % reviews.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);

  const activeReview = reviews[activeIndex];

  return (
    <section id="reviews" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-red-50 text-red-600 text-sm font-medium rounded-full mb-4">
            Отзывы
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Что говорят наши <span className="text-red-600">клиенты</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Более 500 довольных клиентов. Читайте реальные отзывы о нашей работе.
          </p>
        </div>

        {/* Featured Review */}
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden mb-12">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Photo side */}
            <div className="relative h-[300px] lg:h-[480px] overflow-hidden">
              {activeReview.photoUrl ? (
                <img
                  src={activeReview.photoUrl}
                  alt={`Проект ${activeReview.name}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center">
                  <Quote className="w-24 h-24 text-white/20" />
                </div>
              )}
              {activeReview.hasVideo && (
                <button className="absolute inset-0 flex items-center justify-center group">
                  <div className="w-20 h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center
                                shadow-2xl group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-red-600 ml-1" />
                  </div>
                </button>
              )}
              <div className="absolute bottom-4 left-4 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-gray-700">
                {activeReview.project}
              </div>
            </div>

            {/* Review Content */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <Quote className="w-10 h-10 text-red-100 mb-6" />
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 italic">
                «{activeReview.text}»
              </p>

              <div className="flex items-center gap-4 mb-6">
                <img
                  src={activeReview.avatar}
                  alt={activeReview.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-gray-100"
                />
                <div>
                  <div className="font-bold text-gray-900">{activeReview.name}</div>
                  <div className="text-sm text-gray-500">{activeReview.location}</div>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-8">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < activeReview.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-400">{activeReview.date}</span>
              </div>

              {/* Navigation */}
              <div className="flex items-center gap-4">
                <button
                  onClick={prev}
                  className="w-12 h-12 border-2 border-gray-200 rounded-full flex items-center justify-center
                           hover:border-red-600 hover:text-red-600 transition-colors text-gray-600"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex gap-2">
                  {reviews.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === activeIndex ? 'w-8 bg-red-600' : 'w-2 bg-gray-300 hover:bg-gray-400'
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={next}
                  className="w-12 h-12 border-2 border-gray-200 rounded-full flex items-center justify-center
                           hover:border-red-600 hover:text-red-600 transition-colors text-gray-600"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mini Review Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setActiveIndex(reviews.indexOf(review))}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                «{review.text}»
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="text-sm font-semibold text-gray-900">{review.name}</div>
                  <div className="text-xs text-gray-400">{review.project}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-gray-400 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span>Все отзывы реальные</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span>Можем предоставить контакты</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span>Средняя оценка 4.9 из 5</span>
          </div>
        </div>
      </div>
    </section>
  );
}
