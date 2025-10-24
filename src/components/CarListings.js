import React from 'react';
import { Heart, ArrowRight, ArrowLeft } from 'lucide-react';

const CarListings = () => {
  const cars = [
    {
      id: 1,
      image: '/images/car1.jpg',
      title: 'Skoda Octavia 2021',
      price: '$ 800 $',
      location: '23 тис. км',
      year: '2021'
    },
    {
      id: 2,
      image: '/images/car2.jpg',
      title: 'Chevrolet Lacetti 2009',
      price: '$ 400 $',
      location: '135 тис. км',
      year: '2009'
    },
    {
      id: 3,
      image: '/images/car3.jpg',
      title: 'Mercedes-Benz CLS-Class',
      price: '31 990 $',
      location: '145 тис. км',
      year: '2015'
    },
    {
      id: 4,
      image: '/images/car4.jpg',
      title: 'BMW 3 Series 2017',
      price: '16 800 $',
      location: '187 тис. км',
      year: '2017'
    }
  ];

  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <span className="bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">NEW!</span>
            <span className="bg-orange-500 text-white px-2 py-1 rounded text-sm">Відеооглядання</span>
            <h2 className="text-xl font-bold">Перегляд авто онлайн</h2>
          </div>
          <button className="text-blue-600 hover:text-blue-800 flex items-center">
            Ще на сайті
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>
        
        <div className="relative">
          <button className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white shadow-lg rounded-full p-2 z-10">
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cars.map((car) => (
              <div key={car.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img src={car.image} alt={car.title} className="w-full h-48 object-cover" />
                  <button className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md">
                    <Heart className="w-4 h-4 text-gray-400" />
                  </button>
                  <div className="absolute bottom-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs">
                    Відеоогляд
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 mb-2">{car.title}</h3>
                  <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
                    <span>{car.location}</span>
                    <span>{car.year}</span>
                  </div>
                  <div className="text-lg font-bold text-green-600">{car.price}</div>
                </div>
              </div>
            ))}
          </div>
          
          <button className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white shadow-lg rounded-full p-2 z-10">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CarListings;