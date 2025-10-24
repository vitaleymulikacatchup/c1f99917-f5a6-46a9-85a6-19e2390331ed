import React, { useState } from 'react';
import { Search } from 'lucide-react';

const SearchForm = () => {
  const [searchData, setSearchData] = useState({
    brand: '',
    model: '',
    region: '',
    year: '',
    priceFrom: '',
    priceTo: ''
  });

  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Search Form */}
          <div className="lg:w-2/3">
            <div className="search-form">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-white text-sm font-medium mb-2">Марка</label>
                  <select className="search-input">
                    <option>Легкові</option>
                    <option>Мотоцикли</option>
                    <option>Вантажівки</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white text-sm font-medium mb-2">Модель</label>
                  <select className="search-input">
                    <option>Регіон</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white text-sm font-medium mb-2">Марка</label>
                  <select className="search-input">
                    <option>Марка</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white text-sm font-medium mb-2">Модель</label>
                  <select className="search-input">
                    <option>Модель</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white text-sm font-medium mb-2">Рік випуску</label>
                  <select className="search-input">
                    <option>Рік, $</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white text-sm font-medium mb-2">Ціна, $</label>
                  <input type="text" placeholder="Ціна, $" className="search-input" />
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md">
                  Розширений пошук
                </button>
                <button className="search-button flex items-center justify-center">
                  <Search className="w-4 h-4 mr-2" />
                  Пошук
                </button>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md">
                  Перевірений VIN
                </button>
              </div>
            </div>
          </div>
          
          {/* Honda HR-V Ad */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-4">
                <h3 className="font-bold text-lg">HONDA HR-V</h3>
                <p className="text-sm opacity-90">СТВОРЕНА В ЄВРОПІ</p>
              </div>
              <div className="p-4">
                <img src="/images/honda-hrv.jpg" alt="Honda HR-V" className="w-full h-32 object-cover rounded-md mb-4" />
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md w-full">
                  Дізнатися більше
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Auto Parts Banner */}
        <div className="mt-8">
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">МЕРЧ ДЛЯ ДРАЙВУ,</h3>
                <h3 className="text-xl font-bold text-yellow-400">АВТО - ДЛЯ ЗСУ</h3>
              </div>
              <div className="flex items-center space-x-4">
                <img src="/images/merch-items.jpg" alt="Merchandise" className="w-32 h-20 object-cover rounded" />
                <div className="text-right">
                  <p className="text-sm">AUTO.RIA</p>
                  <p className="text-sm">Мерч-шоп</p>
                  <button className="bg-yellow-400 text-black px-4 py-1 rounded text-sm mt-2">
                    На сайт
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchForm;