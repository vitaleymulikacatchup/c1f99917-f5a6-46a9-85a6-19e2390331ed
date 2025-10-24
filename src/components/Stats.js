import React from 'react';

const Stats = () => {
  return (
    <section className="py-6 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-600">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-blue-600">300 000+</span>
            <span>авто з усієї України</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>за годину +</span>
            <span className="font-bold text-blue-600">671</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>перевірено по VIN-коду +</span>
            <span className="font-bold text-blue-600">269 261</span>
          </div>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4 mt-6">
          <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm">
            7+ місяць
          </button>
          <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm">
            Дизель
          </button>
          <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm">
            Електро
          </button>
          <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm">
            Нові
          </button>
          <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm">
            Для подорожей
          </button>
          <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm">
            7 000-15 000$
          </button>
        </div>
      </div>
    </section>
  );
};

export default Stats;