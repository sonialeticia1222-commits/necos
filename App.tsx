import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuGrid from './components/MenuGrid';
import KidsSection from './components/KidsSection';
import ChefNecoAI from './components/ChefNecoAI';
import Footer from './components/Footer';
import { PROMOTIONS } from './constants';
import { MessageCircle } from 'lucide-react';

// Promo Banner Component (Internal for App)
const PromoBanner: React.FC = () => {
  return (
    <div id="promos" className="bg-brand-red text-white py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-display font-bold text-center mb-8">Promoções da Semana</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {PROMOTIONS.map((promo) => (
            <div key={promo.id} className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl hover:bg-white/20 transition-colors">
              <div className="text-brand-yellow mb-4 text-sm font-bold uppercase tracking-wider">{promo.day}</div>
              <h3 className="text-xl font-bold mb-2">{promo.title}</h3>
              <p className="text-gray-200">{promo.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="min-h-screen flex flex-col font-body">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        <MenuGrid />
        <KidsSection />
        <PromoBanner />
        <ChefNecoAI />
      </main>

      <Footer />

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/5544999999999" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all hover:scale-110 z-50 animate-bounce-slow"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle size={32} />
      </a>
    </div>
  );
}

export default App;