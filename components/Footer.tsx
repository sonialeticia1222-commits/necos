import React from 'react';
import { MapPin, Phone, Clock, Facebook, Instagram } from 'lucide-react';
import { LOCATION_ADDRESS, WHATSAPP_NUMBER } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-brand-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl" role="img" aria-label="pizza">🍕</span>
              <h3 className="text-2xl font-display font-bold">Neco's Pizzas</h3>
            </div>
            <p className="text-gray-400 mb-6">
              A melhor experiência em pizza para Jesuítas e Assis Chateaubriand. 
              Traga a família e divirta-se!
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-brand-red p-2 rounded-full hover:bg-white hover:text-brand-red transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-blue-600 p-2 rounded-full hover:bg-white hover:text-blue-600 transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-display font-bold mb-6 text-brand-yellow">Contato & Localização</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-brand-red shrink-0" />
                <span className="text-gray-300">{LOCATION_ADDRESS}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-brand-red shrink-0" />
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="text-gray-300 hover:text-white">
                  (44) 99999-9999
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="text-brand-red shrink-0" />
                <div className="text-gray-300">
                  <p>Terça a Domingo</p>
                  <p>18:30h às 23:30h</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Links / Map Placeholder */}
          <div>
            <h4 className="text-xl font-display font-bold mb-6 text-brand-yellow">Área de Entrega</h4>
            <div className="bg-gray-800 rounded-xl h-40 flex items-center justify-center border border-gray-700">
              <span className="text-gray-500 flex flex-col items-center">
                <MapPin size={32} className="mb-2" />
                Mapa do Google aqui
              </span>
            </div>
            <p className="mt-4 text-sm text-gray-400">
              Entregamos em Jesuítas (Grátis*) e Assis Chateaubriand (Consultar taxa).
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Neco's Pizzas. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;