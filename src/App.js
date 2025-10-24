import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchForm from './components/SearchForm';
import Stats from './components/Stats';
import CarListings from './components/CarListings';
import BrandLogos from './components/BrandLogos';
import Recommendations from './components/Recommendations';
import News from './components/News';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';

function App() {
  const [showCookieBanner, setShowCookieBanner] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <Hero />
        <SearchForm />
        <Stats />
        <CarListings />
        <BrandLogos />
        <Recommendations />
        <News />
      </main>
      <Footer />
      {showCookieBanner && (
        <CookieBanner onClose={() => setShowCookieBanner(false)} />
      )}
    </div>
  );
}

export default App;