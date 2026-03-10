import { useState } from 'react';
import { Check, ArrowRight, Info, Maximize2 } from 'lucide-react';

interface WindowOption {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  dimensions: string;
  features: string[];
  popular?: boolean;
  image: string;
  profiles: { name: string; price: number }[];
}

const windowOptions: WindowOption[] = [
  {
    id: 'single',
    name: 'Одностворчатое',
    description: 'Идеально для кухни, ванной и небольших помещений',
    basePrice: 8900,
    dimensions: '600×900 мм',
    features: ['Поворотно-откидное', 'Двухкамерный стеклопакет', 'Подоконник в комплекте'],
    image: '🪟',
    profiles: [
      { name: 'REHAU Blitz', price: 8900 },
      { name: 'REHAU Grazio', price: 11200 },
      { name: 'REHAU Delight', price: 13500 },
    ],
  },
  {
    id: 'double',
    name: 'Двустворчатое',
    description: 'Классическое решение для жилых комнат и спален',
    basePrice: 12900,
    dimensions: '1200×1400 мм',
    features: ['Поворотно-откидное', 'Двухкамерный стеклопакет', 'Подоконник в комплекте', 'Москитная сетка'],
    popular: true,
    image: '🪟',
    profiles: [
      { name: 'REHAU Blitz', price: 12900 },
      { name: 'REHAU Grazio', price: 16400 },
      { name: 'REHAU Delight', price: 19800 },
    ],
  },
  {
    id: 'balcony',
    name: 'Балконный блок',
    description: 'Дверь + окно — полный комплект для выхода на балкон',
    basePrice: 18500,
    dimensions: '2100×2100 мм',
    features: ['Балконная дверь', 'Поворотно-откидное окно', 'Двухкамерный стеклопакет', 'Подоконник и порог', 'Москитная сетка'],
    image: '🚪',
    profiles: [
      { name: 'REHAU Blitz', price: 18500 },
      { name: 'REHAU Grazio', price: 23200 },
      { name: 'REHAU Delight', price: 27800 },
    ],
  },
];

export default function PricingSection() {
  const [selectedProfile, setSelectedProfile] = useState<Record<string, number>>({
    single: 0,
    double: 0,
    balcony: 0,
  });

  return (
    <section id="pricing" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Info className="w-4 h-4" />
            Ориентировочные цены
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Примеры <span className="text-red-600">цен</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Точная стоимость рассчитывается после бесплатного замера.
            Цены указаны с учётом стандартной комплектации.
          </p>
        </div>

        {/* Price Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {windowOptions.map((option) => {
            const profileIdx = selectedProfile[option.id] || 0;
            const currentPrice = option.profiles[profileIdx].price;
            const currentProfile = option.profiles[profileIdx].name;

            return (
              <div
                key={option.id}
                className={`relative rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
                  option.popular
                    ? 'border-red-500 shadow-xl shadow-red-500/10 scale-[1.02]'
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-lg'
                }`}
              >
                {/* Popular badge */}
                {option.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-red-600 text-white text-center text-sm font-medium py-1.5">
                    Самый популярный
                  </div>
                )}

                <div className={`p-6 lg:p-8 ${option.popular ? 'pt-12' : ''}`}>
                  {/* Window visual */}
                  <div className="flex items-center justify-center mb-6">
                    <div className={`w-32 h-32 rounded-2xl flex items-center justify-center text-6xl ${
                      option.popular ? 'bg-red-50' : 'bg-gray-50'
                    }`}>
                      {option.image}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 text-center mb-1">
                    {option.name}
                  </h3>
                  <p className="text-sm text-gray-500 text-center mb-2">
                    {option.description}
                  </p>

                  {/* Dimensions */}
                  <div className="flex items-center justify-center gap-1.5 text-sm text-gray-400 mb-6">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>{option.dimensions}</span>
                  </div>

                  {/* Profile Selector */}
                  <div className="space-y-2 mb-6">
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Профиль</p>
                    <div className="grid grid-cols-3 gap-1 bg-gray-100 rounded-lg p-1">
                      {option.profiles.map((profile, idx) => (
                        <button
                          key={profile.name}
                          onClick={() =>
                            setSelectedProfile((prev) => ({ ...prev, [option.id]: idx }))
                          }
                          className={`text-xs py-2 px-1 rounded-md font-medium transition-all ${
                            profileIdx === idx
                              ? 'bg-white text-gray-900 shadow-sm'
                              : 'text-gray-500 hover:text-gray-700'
                          }`}
                        >
                          {profile.name.replace('REHAU ', '')}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-center mb-6">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-sm text-gray-400">от</span>
                      <span className={`text-4xl font-bold ${option.popular ? 'text-red-600' : 'text-gray-900'}`}>
                        {currentPrice.toLocaleString('ru-RU')}
                      </span>
                      <span className="text-lg text-gray-400">₽</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{currentProfile}</p>
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    {option.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                          option.popular ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                        }`}>
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <button
                    className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
                      option.popular
                        ? 'bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-500/25'
                        : 'bg-gray-900 text-white hover:bg-gray-800'
                    }`}
                  >
                    Рассчитать стоимость
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="bg-gradient-to-r from-gray-50 to-red-50 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Нужен точный расчёт?
            </h3>
            <p className="text-gray-500 text-sm">
              Цены зависят от размеров, этажности, типа стеклопакета и дополнительных опций.
              Вызовите замерщика — это бесплатно и ни к чему не обязывает.
            </p>
          </div>
          <button className="flex-shrink-0 bg-red-600 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-red-700 transition-colors shadow-lg shadow-red-500/25 flex items-center gap-2">
            Бесплатный замер
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
