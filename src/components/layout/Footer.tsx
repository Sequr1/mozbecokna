import { Link } from 'react-router-dom';
import { Phone, MapPin, Mail, ArrowUpRight, Clock } from 'lucide-react';

const footerNav = {
  services: [
    { name: 'Окна REHAU', href: '/okna-rehau' },
    { name: 'Пластиковые окна', href: '/plastikovye-okna' },
    { name: 'Окна для квартиры', href: '/okna-dlya-kvartiry' },
    { name: 'Окна для дома', href: '/okna-dlya-doma' },
  ],
  company: [
    { name: 'Монтаж окон', href: '/montazh-okon' },
    { name: 'Цены на окна', href: '/ceny-na-okna' },
    { name: 'Наши работы', href: '/projects' },
    { name: 'Контакты', href: '/kontakty' },
  ],
  articles: [
    { name: 'Как выбрать окна', href: '/blog' },
    { name: 'Про монтаж', href: '/blog' },
    { name: 'О ценах', href: '/blog' },
    { name: 'Решение проблем', href: '/blog' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E2001A]">
                <span className="text-sm font-extrabold text-white">R</span>
              </div>
              <div>
                <span className="text-xl font-bold text-white">REHAU</span>
                <span className="ml-1 text-xs font-medium text-gray-500">партнёр</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-gray-500 max-w-xs mb-6">
              Официальный партнёр REHAU. Производство и профессиональный монтаж
              пластиковых окон с гарантией качества.
            </p>
            <div className="space-y-3">
              <a href="tel:+78001234567" className="flex items-center gap-3 text-sm hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-[#E2001A]" />
                8 (800) 123-45-67
              </a>
              <a href="mailto:info@rehau-okna.ru" className="flex items-center gap-3 text-sm hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-[#E2001A]" />
                info@rehau-okna.ru
              </a>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 text-[#E2001A]" />
                г. Москва, ул. Примерная, д. 1
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="w-4 h-4 text-[#E2001A]" />
                Пн–Вс: 9:00–21:00
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Продукция</h4>
            <ul className="space-y-3">
              {footerNav.services.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-sm hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    {item.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Компания</h4>
            <ul className="space-y-3">
              {footerNav.company.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-sm hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    {item.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Articles */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Полезные статьи</h4>
            <ul className="space-y-3">
              {footerNav.articles.map((item, i) => (
                <li key={i}>
                  <Link
                    to={item.href}
                    className="text-sm hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    {item.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-600">
              © {new Date().getFullYear()} REHAU Окна. Все права защищены. Официальный партнёр REHAU.
            </p>
            <div className="flex items-center gap-6 text-xs text-gray-600">
              <Link to="/privacy" className="hover:text-gray-400 transition-colors">
                Политика конфиденциальности
              </Link>
              <Link to="/offer" className="hover:text-gray-400 transition-colors">
                Договор оферты
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
