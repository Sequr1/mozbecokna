import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight, ArrowRight, BookOpen, Clock, Tag,
  Search, Calendar, User, ArrowUpRight, TrendingUp
} from 'lucide-react';

interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
  featured?: boolean;
  links: { title: string; href: string }[];
}

const categoryList = [
  { id: 'all', label: 'Все статьи', slug: '' },
  { id: 'vybor-okon', label: 'Выбор окон', slug: 'vybor-okon' },
  { id: 'montazh', label: 'Монтаж', slug: 'montazh' },
  { id: 'ceny', label: 'Цены', slug: 'ceny' },
  { id: 'problemy', label: 'Решение проблем', slug: 'problemy' },
];

const articles: Article[] = [
  {
    id: 1,
    title: 'Как выбрать пластиковые окна: полное руководство',
    slug: 'kak-vybrat-plastikovye-okna',
    excerpt: 'Разбираем все критерии выбора: профиль, стеклопакет, фурнитура. На что обращать внимание и как не переплатить за ненужные опции.',
    category: 'Выбор окон',
    categorySlug: 'vybor-okon',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=500&fit=crop',
    author: 'Андрей Петров',
    date: '15 марта 2024',
    readTime: '8 мин',
    featured: true,
    links: [
      { title: 'Пластиковые окна', href: '/plastikovye-okna' },
      { title: 'Окна REHAU', href: '/okna-rehau' },
      { title: 'Цены на окна', href: '/ceny-na-okna' },
    ],
  },
  {
    id: 2,
    title: 'Почему монтаж важнее самого окна',
    slug: 'pochemu-montazh-vazhneye',
    excerpt: 'Даже самый дорогой профиль не спасёт от продувания, если окно установлено неправильно. Разбираем типичные ошибки монтажа.',
    category: 'Монтаж',
    categorySlug: 'montazh',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=500&fit=crop',
    author: 'Михаил Иванов',
    date: '10 марта 2024',
    readTime: '6 мин',
    links: [
      { title: 'Монтаж окон', href: '/montazh-okon' },
      { title: 'Наши работы', href: '/projects' },
    ],
  },
  {
    id: 3,
    title: 'Сколько стоят окна REHAU в 2024 году',
    slug: 'skolko-stoyat-okna-rehau-2024',
    excerpt: 'Актуальные цены на окна REHAU всех серий: от бюджетного Blitz до премиального Intelio. Что входит в стоимость и на чём можно сэкономить.',
    category: 'Цены',
    categorySlug: 'ceny',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=500&fit=crop',
    author: 'Андрей Петров',
    date: '5 марта 2024',
    readTime: '5 мин',
    featured: true,
    links: [
      { title: 'Цены на окна', href: '/ceny-na-okna' },
      { title: 'Калькулятор', href: '/' },
    ],
  },
  {
    id: 4,
    title: 'Окна для квартиры: как выбрать правильно',
    slug: 'okna-dlya-kvartiry-kak-vybrat',
    excerpt: 'Особенности выбора окон для квартиры: этажность, шумоизоляция, безопасность. Какой профиль подойдёт именно вам.',
    category: 'Выбор окон',
    categorySlug: 'vybor-okon',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=500&fit=crop',
    author: 'Елена Смирнова',
    date: '28 февраля 2024',
    readTime: '7 мин',
    links: [
      { title: 'Окна для квартиры', href: '/okna-dlya-kvartiry' },
      { title: 'Окна REHAU', href: '/okna-rehau' },
    ],
  },
  {
    id: 5,
    title: 'Конденсат на окнах: причины и решения',
    slug: 'kondensat-na-oknakh',
    excerpt: 'Почему на окнах появляется конденсат, когда это нормально, а когда — признак проблемы. Практические способы решения.',
    category: 'Решение проблем',
    categorySlug: 'problemy',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=500&fit=crop',
    author: 'Михаил Иванов',
    date: '20 февраля 2024',
    readTime: '5 мин',
    links: [
      { title: 'Монтаж окон', href: '/montazh-okon' },
    ],
  },
  {
    id: 6,
    title: 'Можно ли устанавливать окна зимой?',
    slug: 'ustanovka-okon-zimoy',
    excerpt: 'Развеиваем мифы о зимнем монтаже. Когда зимняя установка даже лучше летней и какие есть ограничения.',
    category: 'Монтаж',
    categorySlug: 'montazh',
    image: 'https://images.unsplash.com/photo-1516466723877-e4ec1d736c8a?w=800&h=500&fit=crop',
    author: 'Андрей Петров',
    date: '15 февраля 2024',
    readTime: '4 мин',
    links: [
      { title: 'Монтаж окон', href: '/montazh-okon' },
      { title: 'Контакты', href: '/kontakty' },
    ],
  },
  {
    id: 7,
    title: 'Окна для загородного дома: особенности выбора',
    slug: 'okna-dlya-zagorodnogo-doma',
    excerpt: 'Чем остекление дома отличается от квартирного: большие проёмы, панорамные окна, энергоэффективность, безопасность.',
    category: 'Выбор окон',
    categorySlug: 'vybor-okon',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=500&fit=crop',
    author: 'Елена Смирнова',
    date: '10 февраля 2024',
    readTime: '9 мин',
    links: [
      { title: 'Окна для дома', href: '/okna-dlya-doma' },
      { title: 'Наши работы', href: '/projects' },
    ],
  },
  {
    id: 8,
    title: 'Как сэкономить на окнах без потери качества',
    slug: 'kak-sekonomit-na-oknakh',
    excerpt: 'Где можно сэкономить, а где экономия обернётся проблемами. Сезонные скидки, акции, оптимальные комплектации.',
    category: 'Цены',
    categorySlug: 'ceny',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=500&fit=crop',
    author: 'Андрей Петров',
    date: '5 февраля 2024',
    readTime: '6 мин',
    links: [
      { title: 'Цены на окна', href: '/ceny-na-okna' },
      { title: 'Каталог окон', href: '/okna' },
    ],
  },
  {
    id: 9,
    title: 'Продувает из окна: что делать',
    slug: 'produvaet-iz-okna',
    excerpt: 'Пошаговая диагностика причин продувания. Когда можно починить самостоятельно, а когда нужен специалист.',
    category: 'Решение проблем',
    categorySlug: 'problemy',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=500&fit=crop',
    author: 'Михаил Иванов',
    date: '1 февраля 2024',
    readTime: '5 мин',
    links: [
      { title: 'Монтаж окон', href: '/montazh-okon' },
      { title: 'Контакты', href: '/kontakty' },
    ],
  },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = articles.filter(a => {
    const matchCat = activeCategory === 'all' || a.categorySlug === activeCategory;
    const matchSearch = !searchQuery || a.title.toLowerCase().includes(searchQuery.toLowerCase()) || a.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const featuredArticles = articles.filter(a => a.featured);

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-white pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
            <Link to="/" className="hover:text-red-600 transition">Главная</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-700 font-medium">Полезные статьи</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <BookOpen className="w-4 h-4" />
              Блог
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              Полезные <span className="text-[#E2001A]">статьи</span>
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed">
              Экспертные материалы о выборе, установке и обслуживании пластиковых окон. 
              Помогаем принять правильное решение.
            </p>
          </div>

          {/* Search */}
          <div className="mt-8 max-w-xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Поиск по статьям..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-red-300 transition"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {activeCategory === 'all' && !searchQuery && (
        <section className="pb-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-2 mb-8">
              <TrendingUp className="w-5 h-5 text-red-600" />
              <h2 className="text-xl font-bold text-gray-900">Популярные статьи</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {featuredArticles.map(article => (
                <div key={article.id}
                  className="group relative rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300">
                  <div className="grid md:grid-cols-[1fr,1.2fr]">
                    <div className="h-48 md:h-auto">
                      <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-2.5 py-1 bg-red-50 text-red-600 rounded-full text-xs font-semibold">{article.category}</span>
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />{article.readTime}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-red-600 transition leading-snug">
                        {article.title}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">{article.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-gray-400">
                          <User className="w-3 h-3" />{article.author}
                          <span>·</span>
                          <Calendar className="w-3 h-3" />{article.date}
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-red-600 transition" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categories + Articles Grid */}
      <section className="py-16 bg-[#f7f7f8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categoryList.map(c => (
              <button key={c.id} onClick={() => setActiveCategory(c.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition ${activeCategory === c.id ? 'bg-[#E2001A] text-white shadow-lg shadow-red-200' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}>
                {c.label}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">Статьи не найдены</p>
              <p className="text-gray-400 text-sm mt-1">Попробуйте изменить запрос или категорию</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(article => (
                <article key={article.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-lg hover:border-gray-300 transition-all duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <img src={article.image} alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-semibold text-gray-700">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{article.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{article.readTime}</span>
                    </div>
                    <h3 className="text-base font-bold text-gray-900 mb-2 group-hover:text-red-600 transition leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 mb-4">{article.excerpt}</p>

                    {/* SEO cross-links */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {article.links.map(link => (
                        <Link key={link.href} to={link.href}
                          className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 hover:bg-red-50 hover:text-red-600 text-gray-600 rounded-full text-[11px] font-medium transition">
                          <Tag className="w-2.5 h-2.5" />{link.title}
                        </Link>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <User className="w-3 h-3" />{article.author}
                      </div>
                      <span className="text-sm font-semibold text-red-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                        Читать <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Categories SEO block */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Разделы <span className="text-red-600">блога</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Выбор окон', desc: 'Как правильно выбрать окна для квартиры и дома', count: 3, color: 'bg-blue-50 text-blue-700 border-blue-100', slug: 'vybor-okon' },
              { title: 'Монтаж', desc: 'Всё о технологии установки и важности правильного монтажа', count: 2, color: 'bg-green-50 text-green-700 border-green-100', slug: 'montazh' },
              { title: 'Цены', desc: 'Актуальные цены, акции и способы сэкономить', count: 2, color: 'bg-amber-50 text-amber-700 border-amber-100', slug: 'ceny' },
              { title: 'Решение проблем', desc: 'Конденсат, продувание и другие проблемы с окнами', count: 2, color: 'bg-red-50 text-red-700 border-red-100', slug: 'problemy' },
            ].map(cat => (
              <button key={cat.slug} onClick={() => { setActiveCategory(cat.slug); window.scrollTo({ top: 600, behavior: 'smooth' }); }}
                className={`${cat.color} border rounded-2xl p-6 text-left hover:shadow-lg transition-all group`}>
                <h3 className="text-lg font-bold mb-2 group-hover:underline">{cat.title}</h3>
                <p className="text-sm opacity-80 mb-3">{cat.desc}</p>
                <div className="text-xs font-semibold">{cat.count} статей →</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#f7f7f8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Не нашли ответ на свой вопрос?
          </h2>
          <p className="text-gray-500 mb-8 max-w-lg mx-auto">
            Свяжитесь с нами — ответим на любые вопросы об окнах, монтаже и ценах
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/kontakty"
              className="inline-flex items-center justify-center gap-2 bg-[#E2001A] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#c50017] transition shadow-lg shadow-red-200">
              Задать вопрос <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="tel:+78001234567"
              className="inline-flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl font-semibold hover:border-gray-300 transition">
              8 (800) 123-45-67
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
