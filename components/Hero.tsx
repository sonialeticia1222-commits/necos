import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-brand-dark text-white overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 opacity-40">
        <img 
          src="https://picsum.photos/id/292/1920/1080" 
          alt="Pizza Background" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-4 py-20 md:py-32 relative z-10 text-center md:text-left">
        <div className="max-w-2xl">
          <span className="inline-block bg-brand-orange text-white px-3 py-1 rounded-full text-sm font-bold mb-4 uppercase tracking-wider animate-bounce">
            Atendendo Jesuítas & Assis
          </span>
          <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-6">
            A Pizza que vira <span className="text-brand-yellow">Arte</span> e mata a sua fome!
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 font-body">
            Bordas recheadas, sabores incríveis e a exclusiva caixa para colorir que as crianças amam. Peça agora e receba quentinha.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
            <a 
              href="#menu" 
              className="bg-brand-red hover:bg-red-700 text-white text-lg font-bold py-4 px-8 rounded-xl transition-transform transform hover:scale-105 flex items-center justify-center gap-2"
            >
              Ver Cardápio
            </a>
            <a 
              href="#kids" 
              className="bg-white hover:bg-gray-100 text-brand-dark text-lg font-bold py-4 px-8 rounded-xl transition-transform transform hover:scale-105 flex items-center justify-center gap-2"
            >
              Conhecer Área Kids <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Decorative Wave */}
      <div className="absolute bottom-0 w-full leading-none text-brand-cream">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" width="100%" height="60">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="currentColor"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;