import React from 'react';
import { Menu, User, Heart, Bell } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200">
      {/* Top navigation */}
      <div className="bg-gray-100 py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">RIA.com</span>
            <span className="text-blue-600">Автомобілі</span>
            <span className="text-gray-600">Нерухомість</span>
            <span className="text-gray-600">Автозапчастини</span>
            <div className="flex items-center space-x-1">
              <img src="/images/ukraine-flag.png" alt="Ukraine" className="w-4 h-3" />
              <span className="text-gray-600">Збір на авто для ЗСУ</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Heart className="w-4 h-4 text-gray-600" />
            <Bell className="w-4 h-4 text-gray-600" />
            <span className="text-gray-600">Увійти в кабінет</span>
          </div>
        </div>
      </div>
      
      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <span className="auto-logo">auto</span>
              <span className="ria-logo">RIA</span>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-gray-700 hover:text-blue-600">Вживані авто</a>
              <a href="#" className="text-gray-700 hover:text-blue-600">Нові авто</a>
              <a href="#" className="text-gray-700 hover:text-blue-600">Новини</a>
              <div className="relative">
                <button className="flex items-center text-gray-700 hover:text-blue-600">
                  Все для авто
                  <Menu className="w-4 h-4 ml-1" />
                </button>
              </div>
            </nav>
          </div>
          <button className="bg-auto-green text-white px-6 py-2 rounded-md font-medium hover:bg-green-600 transition-colors">
            + Продати авто
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;