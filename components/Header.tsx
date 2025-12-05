import React, { useState } from 'react';
import { Menu, X, Phone, Instagram } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Cardápio', href: '#menu' },
    { name: 'Área Kids', href: '#kids' },
    { name: 'Promoções', href: '#promos' },
    { name: 'Chef Neco AI', href: '#ai-chef' },
    { name: 'Contato', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-brand-red text-white shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="bg-white p-1 rounded-full">
            {/* Placeholder for Mascot Logo */}
            <span className="text-2xl" role="img" aria-label="pizza">🐻🍕</span>
          </div>
          <a href="#" className="text-2xl font-display font-bold tracking-wide">
            Neco's Pizzas
          </a>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-6 font-semibold">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="hover:text-brand-yellow transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Social / Contact Desktop */}
        <div className="hidden md:flex items-center space-x-4">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-brand-yellow">
            <Instagram size={24} />
          </a>
          <a 
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            className="bg-brand-yellow text-brand-dark px-4 py-2 rounded-full font-bold hover:bg-white transition-colors flex items-center gap-2"
          >
            <Phone size={18} />
            Pedir Agora
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-brand-red border-t border-white/20">
          <nav className="flex flex-col p-4 space-y-4 font-semibold">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="block text-lg"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              className="bg-brand-yellow text-brand-dark text-center py-3 rounded-xl font-bold mt-4"
            >
              Fazer Pedido no WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;