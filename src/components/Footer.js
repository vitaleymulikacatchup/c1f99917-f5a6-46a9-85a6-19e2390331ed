import React from 'react';
import { Facebook, Instagram, Youtube, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Mobile App Section */}
        <div className="text-center mb-8">
          <h3 className="text-xl font-bold mb-2">AUTO.RIA у вашому смартфоні</h3>
          <p className="text-gray-600 mb-4">Все для купівлі та продажу авто в додатку AUTO.RIA</p>
          <div className="flex justify-center space-x-4 mb-6">
            <img src="/images/app-store.png" alt="App Store" className="h-10" />
            <img src="/images/google-play.png" alt="Google Play" className="h-10" />
            <img src="/images/app-gallery.png" alt="AppGallery" className="h-10" />
          </div>
          <p className="text-gray-600 mb-4">Приєднуйтесь до спільноти автолюбителів AUTO.RIA</p>
          <div className="flex justify-center space-x-4">
            <Facebook className="w-6 h-6 text-blue-600" />
            <Instagram className="w-6 h-6 text-pink-600" />
            <Youtube className="w-6 h-6 text-red-600" />
            <Send className="w-6 h-6 text-blue-400" />
          </div>
        </div>
        
        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-semibold text-blue-600 mb-4">Вживані авто</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-600">Автодилери</a></li>
              <li><a href="#" className="hover:text-blue-600">Електромобілі</a></li>
              <li><a href="#" className="hover:text-blue-600">Пригнані авто</a></li>
              <li><a href="#" className="hover:text-blue-600">Нерозмитнені авто</a></li>
              <li><a href="#" className="hover:text-blue-600">GARAGE AUTO.RIA</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-blue-600 mb-4">Новини</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-600">Тест-драйви</a></li>
              <li><a href="#" className="hover:text-blue-600">Електромобілі</a></li>
              <li><a href="#" className="hover:text-blue-600">Розмитнення</a></li>
              <li><a href="#" className="hover:text-blue-600">Онлайн-журнал</a></li>
              <li><a href="#" className="hover:text-blue-600">Як підготувати авто до зими</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-blue-600 mb-4">Нові авто</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-600">Автосалони</a></li>
              <li><a href="#" className="hover:text-blue-600">Мотосалони</a></li>
              <li><a href="#" className="hover:text-blue-600">Спецтехніка</a></li>
              <li><a href="#" className="hover:text-blue-600">Нові Електромобілі</a></li>
              <li><a href="#" className="hover:text-blue-600">Автоцентр AUTO.RIA</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-blue-600 mb-4">Відгуки про авто</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-600">Авто Лідер</a></li>
              <li><a href="#" className="hover:text-blue-600">RIA.com для бізнесу</a></li>
              <li><a href="#" className="hover:text-blue-600">RIA.com Marketplaces</a></li>
              <li><a href="#" className="hover:text-blue-600">API для розробників</a></li>
              <li><a href="#" className="hover:text-blue-600">Вікіпедія про AUTO.RIA</a></li>
            </ul>
          </div>
        </div>
        
        {/* Catalog Section */}
        <div className="border-t border-gray-200 pt-8">
          <h4 className="font-semibold mb-4">Каталог автомобілів:</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 text-sm text-gray-600">
            <div>
              <p><a href="#" className="hover:text-blue-600">Легкові авто</a> <span className="text-gray-400">300 000</span></p>
              <p><a href="#" className="hover:text-blue-600">Автобуси</a> <span className="text-gray-400">1 234</span></p>
              <p><a href="#" className="hover:text-blue-600">Каталог автосалонів</a> <span className="text-gray-400">500 000</span></p>
            </div>
            <div>
              <p><a href="#" className="hover:text-blue-600">Мотоцикли</a> <span className="text-gray-400">15 000</span></p>
              <p><a href="#" className="hover:text-blue-600">Водний транспорт</a> <span className="text-gray-400">2 345</span></p>
              <p><a href="#" className="hover:text-blue-600">Каталог автосервісів</a> <span className="text-gray-400">25 000</span></p>
            </div>
            <div>
              <p><a href="#" className="hover:text-blue-600">Вантажівки</a> <span className="text-gray-400">45 000</span></p>
              <p><a href="#" className="hover:text-blue-600">Повітряний транспорт</a> <span className="text-gray-400">567</span></p>
              <p><a href="#" className="hover:text-blue-600">Каталог запчастин</a> <span className="text-gray-400">1 000 000</span></p>
            </div>
            <div>
              <p><a href="#" className="hover:text-blue-600">Причепи</a> <span className="text-gray-400">8 900</span></p>
              <p><a href="#" className="hover:text-blue-600">Спецтехніка</a> <span className="text-gray-400">12 345</span></p>
              <p><a href="#" className="hover:text-blue-600">Каталог шин</a> <span className="text-gray-400">500 000</span></p>
            </div>
            <div>
              <p><a href="#" className="hover:text-blue-600">Сільгосптехніка</a> <span className="text-gray-400">6 789</span></p>
              <p><a href="#" className="hover:text-blue-600">Електромобілі</a> <span className="text-gray-400">3 456</span></p>
              <p><a href="#" className="hover:text-blue-600">Каталог дисків</a> <span className="text-gray-400">200 000</span></p>
            </div>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="border-t border-gray-200 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <span className="auto-logo">auto</span>
              <span className="ria-logo">RIA</span>
              <span className="text-sm text-gray-600">ЗНАЄМО, ЩО ПЕРЕВІРЯЛИ</span>
            </div>
            <div className="text-sm text-gray-500">
              © 2023 RIA.com
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;