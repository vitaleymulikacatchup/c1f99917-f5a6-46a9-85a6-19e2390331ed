import React from 'react';

const Recommendations = () => {
  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl font-bold mb-6">AUTO.RIA рекомендує</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-semibold mb-4">Можливості розміщення</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-600">Продавання авто в кредит</a></li>
              <li><a href="#" className="hover:text-blue-600">Вигідні на 100 грн. 45%</a></li>
              <li><a href="#" className="hover:text-blue-600">Вигідні на публікації до -45%</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Пошук автомобіля</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-600">Пошук перевірених авто</a></li>
              <li><a href="#" className="hover:text-blue-600">Пошук нових авто</a></li>
              <li><a href="#" className="hover:text-blue-600">Пошук за каталогом</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Автомобільні компанії</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-600">Автосалони всієї України</a></li>
              <li><a href="#" className="hover:text-blue-600">Автодилери всієї України</a></li>
              <li><a href="#" className="hover:text-blue-600">Авто під замовлення з-за кордону</a></li>
            </ul>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          <div>
            <h3 className="font-semibold mb-4">Товари для авто</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-600">Нові і б/у запчастини</a></li>
              <li><a href="#" className="hover:text-blue-600">Шини та диски</a></li>
              <li><a href="#" className="hover:text-blue-600">Тюнінг та ВСЯ Україна</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Перед купівлею авто</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-600">Все для власника авто</a></li>
              <li><a href="#" className="hover:text-blue-600">Перевірити авто на AUTO.RIA</a></li>
              <li><a href="#" className="hover:text-blue-600">Офіційні тести з ПДР України</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Автомобільні послуги</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-600">Митний калькулятор</a></li>
              <li><a href="#" className="hover:text-blue-600">Калькулятор страхових цін</a></li>
              <li><a href="#" className="hover:text-blue-600">СТО</a></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Recommendations;