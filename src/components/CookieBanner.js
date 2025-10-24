import React from 'react';
import { X } from 'lucide-react';

const CookieBanner = ({ onClose }) => {
  return (
    <div className="cookie-banner">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="auto-logo">auto</span>
            <span className="ria-logo">RIA</span>
          </div>
          <div className="text-sm">
            <span className="font-semibold">AUTO.RIA безпечний для вас</span>
            <p className="text-gray-600">
              Ми використовуємо cookie-файли. Ознайомитись з{' '}
              <a href="#" className="text-blue-600 hover:underline">
                Політикою використання файлів cookies
              </a>
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm">
            Розумію і дозволяю
          </button>
          <button className="text-gray-600 hover:text-gray-800 px-4 py-2 text-sm">
            Налаштувати
          </button>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;