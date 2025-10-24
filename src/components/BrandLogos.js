import React from 'react';

const BrandLogos = () => {
  const categories = [
    { name: 'Легкові б/у', icon: '/images/category-car.png' },
    { name: 'Нові авто', icon: '/images/category-new.png' },
    { name: 'Мото', icon: '/images/category-moto.png' },
    { name: 'Вантажівки', icon: '/images/category-truck.png' },
    { name: 'Причепи', icon: '/images/category-trailer.png' },
    { name: 'Спецтехніка', icon: '/images/category-special.png' },
    { name: 'Сільгосптехніка', icon: '/images/category-agro.png' },
    { name: 'Автобуси', icon: '/images/category-bus.png' },
    { name: 'Водний', icon: '/images/category-water.png' }
  ];

  const brands = [
    { name: 'ВАЗ', logo: '/images/brand-vaz.png' },
    { name: 'Volkswagen', logo: '/images/brand-vw.png' },
    { name: 'Mercedes-Benz', logo: '/images/brand-mercedes.png' },
    { name: 'Opel', logo: '/images/brand-opel.png' },
    { name: 'Renault', logo: '/images/brand-renault.png' },
    { name: 'BMW', logo: '/images/brand-bmw.png' },
    { name: 'Ford', logo: '/images/brand-ford.png' },
    { name: 'Audi', logo: '/images/brand-audi.png' },
    { name: 'Toyota', logo: '/images/brand-toyota.png' },
    { name: 'Daewoo', logo: '/images/brand-daewoo.png' },
    { name: 'Skoda', logo: '/images/brand-skoda.png' },
    { name: 'Nissan', logo: '/images/brand-nissan.png' },
    { name: 'Honda', logo: '/images/brand-honda.png' },
    { name: 'Hyundai', logo: '/images/brand-hyundai.png' },
    { name: 'Mitsubishi', logo: '/images/brand-mitsubishi.png' },
    { name: 'Chevrolet', logo: '/images/brand-chevrolet.png' },
    { name: 'Peugeot', logo: '/images/brand-peugeot.png' },
    { name: 'Всі марки', logo: '/images/brand-all.png' }
  ];

  return (
    <section className="py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Categories */}
        <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-9 gap-4 mb-8">
          {categories.map((category, index) => (
            <div key={index} className="flex flex-col items-center p-4 bg-white rounded-lg hover:shadow-md transition-shadow cursor-pointer">
              <img src={category.icon} alt={category.name} className="w-8 h-8 mb-2" />
              <span className="text-xs text-center text-gray-700">{category.name}</span>
            </div>
          ))}
        </div>
        
        {/* Brand Logos */}
        <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-9 gap-4">
          {brands.map((brand, index) => (
            <div key={index} className="flex flex-col items-center p-4 bg-white rounded-lg hover:shadow-md transition-shadow cursor-pointer">
              <img src={brand.logo} alt={brand.name} className="brand-logo mb-2" />
              <span className="text-xs text-center text-gray-700">{brand.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandLogos;