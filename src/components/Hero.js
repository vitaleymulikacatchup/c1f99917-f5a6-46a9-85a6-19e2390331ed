import React from 'react';

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="bg-yellow-400 text-black px-3 py-1 rounded-md inline-block mb-4 text-sm font-medium">
              В пошуку AUTO.RIA для продати авто в динамічних при новій?
            </div>
            <div className="text-right">
              <button className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-md text-sm">
                Перейти до нової версії
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;