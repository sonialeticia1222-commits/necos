import React, { useState } from 'react';
import { MENU_ITEMS, WHATSAPP_NUMBER } from '../constants';
import { PizzaCategory } from '../types';
import { ShoppingCart } from 'lucide-react';

const MenuGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('Todos');

  const categories = ['Todos', ...Object.values(PizzaCategory)];

  const filteredPizzas = activeCategory === 'Todos' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const handleOrder = (pizzaName: string) => {
    const message = `Olá! Gostaria de pedir a pizza ${pizzaName}.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="menu" className="py-20 bg-brand-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold text-brand-red mb-4">Nosso Cardápio</h2>
          <p className="text-gray-600">Sabores tradicionais, especiais e doces irresistíveis.</p>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full font-bold transition-all ${
                  activeCategory === cat 
                    ? 'bg-brand-red text-white shadow-lg scale-105' 
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPizzas.map((pizza) => (
            <div key={pizza.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={pizza.image} 
                  alt={pizza.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                {pizza.popular && (
                  <span className="absolute top-4 right-4 bg-brand-yellow text-brand-dark text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    Mais Pedida ⭐
                  </span>
                )}
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold font-display text-brand-dark">{pizza.name}</h3>
                  <span className="text-brand-red font-bold">{pizza.price}</span>
                </div>
                <p className="text-gray-500 text-sm mb-6 h-12 line-clamp-2">{pizza.description}</p>
                <button 
                  onClick={() => handleOrder(pizza.name)}
                  className="w-full bg-brand-orange hover:bg-orange-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <ShoppingCart size={18} />
                  Pedir no WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuGrid;