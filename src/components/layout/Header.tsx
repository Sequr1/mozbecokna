import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, ChevronDown } from 'lucide-react';

const navigation = [
  { name: 'Главная', href: '/' },
  {
    name: 'Окна',
    href: '/okna',
    children: [
      { name: 'Окна REHAU', href: '/okna-rehau' },
      { name: 'Пластиковые окна', href: '/plastikovye-okna' },
      { name: 'Окна для квартиры', href: '/okna-dlya-kvartiry' },
      { name: 'Окна для дома', href: '/okna-dlya-doma' },
    ],
  },
  { name: 'Монтаж', href: '/montazh-okon' },
  { name: 'Цены', href: '/ceny-na-okna' },
  { name: 'Наши работы', href: '/projects' },
  { name: 'Полезные статьи', href: '/blog' },
  { name: 'Контакты', href: '/kontakty' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location]);

  const headerBg = scrolled || !isHome
    ? 'bg-white/95 backdrop-blur-lg shadow-sm border-b border-gray-100'
    : 'bg-transparent';

  const textColor = scrolled || !isHome ? 'text-gray-700' : 'text-gray-800';
  const logoColor = scrolled || !isHome ? 'text-gray-900' : 'text-gray-900';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBg}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E2001A]">
                <span className="text-sm font-extrabold text-white">R</span>
              </div>
              <div>
                <span className={`text-lg font-bold tracking-tight ${logoColor}`}>REHAU</span>
                <span className="ml-1 text-[10px] font-medium text-gray-400">партнёр</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href || 
                  (item.children && item.children.some(c => location.pathname === c.href));
                
                if (item.children) {
                  return (
                    <div
                      key={item.name}
                      className="relative"
                      onMouseEnter={() => setDropdownOpen(true)}
                      onMouseLeave={() => setDropdownOpen(false)}
                    >
                      <Link
                        to={item.href}
                        className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                          isActive
                            ? 'text-[#E2001A] bg-red-50'
                            : `${textColor} hover:text-[#E2001A] hover:bg-gray-50`
                        }`}
                      >
                        {item.name}
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                      </Link>
                      {dropdownOpen && (
                        <div className="absolute top-full left-0 pt-1">
                          <div className="bg-white rounded-xl shadow-xl border border-gray-100 py-2 min-w-[200px]">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                to={child.href}
                                className={`block px-4 py-2.5 text-sm transition-colors ${
                                  location.pathname === child.href
                                    ? 'text-[#E2001A] bg-red-50'
                                    : 'text-gray-600 hover:text-[#E2001A] hover:bg-gray-50'
                                }`}
                              >
                                {child.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      isActive
                        ? 'text-[#E2001A] bg-red-50'
                        : `${textColor} hover:text-[#E2001A] hover:bg-gray-50`
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Phone + CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <a
                href="tel:+78001234567"
                className={`hidden md:flex items-center gap-2 text-sm font-semibold ${textColor} hover:text-[#E2001A] transition-colors`}
              >
                <Phone className="w-4 h-4" />
                8 (800) 123-45-67
              </a>
              <Link
                to="/kontakty"
                className="hidden md:inline-flex items-center justify-center rounded-xl bg-[#E2001A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#c50017] active:scale-[0.98]"
              >
                Заявка
              </Link>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`lg:hidden p-2 rounded-lg ${textColor} hover:bg-gray-100 transition-colors`}
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl">
            <div className="px-4 py-4 space-y-1">
              {navigation.map((item) => (
                <div key={item.name}>
                  <Link
                    to={item.href}
                    className={`block px-4 py-3 text-base font-medium rounded-lg transition-colors ${
                      location.pathname === item.href
                        ? 'text-[#E2001A] bg-red-50'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {item.name}
                  </Link>
                  {item.children && (
                    <div className="pl-6 space-y-0.5 mt-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          className={`block px-4 py-2.5 text-sm rounded-lg transition-colors ${
                            location.pathname === child.href
                              ? 'text-[#E2001A] bg-red-50'
                              : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 mt-4 border-t border-gray-100">
                <a
                  href="tel:+78001234567"
                  className="flex items-center gap-3 px-4 py-3 text-base font-semibold text-gray-700"
                >
                  <Phone className="w-5 h-5 text-[#E2001A]" />
                  8 (800) 123-45-67
                </a>
                <Link
                  to="/kontakty"
                  className="mt-2 flex items-center justify-center w-full rounded-xl bg-[#E2001A] px-5 py-3.5 text-base font-semibold text-white"
                >
                  Оставить заявку
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
      {/* Spacer for fixed header — only on non-home pages */}
      {!isHome && <div className="h-16 md:h-20" />}
    </>
  );
}
