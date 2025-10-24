import React from 'react';

const News = () => {
  const newsItems = [
    {
      id: 1,
      title: 'Новий Toyota Land Cruiser Pj розсекречений! Що вже відомо?',
      date: '27 листопада 2023',
      image: '/images/news1.jpg'
    },
    {
      id: 2,
      title: 'Пільги на електромобілі продовжили до 2027 року! Не все так просто!',
      date: '26 листопада 2023',
      image: '/images/news2.jpg'
    },
    {
      id: 3,
      title: 'Як поводитись на дорозі в туман?',
      date: '25 листопада 2023',
      image: '/images/news3.jpg'
    }
  ];

  return (
    <section className="py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Автомобільні новини</h2>
          <a href="#" className="text-blue-600 hover:text-blue-800">Дивитись всі →</a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newsItems.map((item) => (
            <article key={item.id} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-2 p-3">
                <span className="auto-logo">auto</span>
                <span className="ria-logo">RIA</span>
                <img src="/images/ukraine-flag.png" alt="Ukraine" className="w-4 h-3" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.date}</p>
              </div>
            </article>
          ))}
        </div>
        
        <div className="mt-8 text-center">
          <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-md font-medium">
            Читати AUTO.RIA
          </button>
        </div>
        
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>Приєднуйтесь до спільноти автолюбителів AUTO.RIA</p>
          <div className="flex justify-center space-x-4 mt-4">
            <button className="bg-red-500 text-white px-4 py-2 rounded text-sm">
              Instagram AUTO.RIA
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm">
              Facebook AUTO.RIA
            </button>
            <button className="bg-gray-800 text-white px-4 py-2 rounded text-sm">
              TikTok AUTO.RIA
            </button>
            <button className="bg-blue-400 text-white px-4 py-2 rounded text-sm">
              Telegram AUTO.RIA
            </button>
            <button className="bg-blue-500 text-white px-4 py-2 rounded text-sm">
              Twitter AUTO.RIA
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;