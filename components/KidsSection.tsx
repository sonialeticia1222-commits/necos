import React from 'react';
import { Palette, Camera, Gift } from 'lucide-react';

const KidsSection: React.FC = () => {
  return (
    <section id="kids" className="py-16 bg-brand-yellow/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-brand-orange font-bold uppercase tracking-widest text-sm">Diversão Garantida</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-dark mt-2">
            Pequeno Artista Neco's 🎨
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Aqui a pizza alimenta o corpo e a caixa alimenta a imaginação! Nossas caixas vêm com desenhos exclusivos para a criançada colorir.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-brand-orange rounded-2xl rotate-2 opacity-50 group-hover:rotate-0 transition-transform"></div>
            <img 
              src="https://picsum.photos/id/102/600/400" 
              alt="Criança pintando caixa de pizza" 
              className="relative rounded-2xl shadow-xl w-full object-cover h-80 md:h-96 transform group-hover:-translate-y-2 transition-transform"
            />
            <div className="absolute bottom-4 right-4 bg-white p-2 rounded-lg shadow-lg rotate-3">
              <span className="text-2xl">🖍️</span>
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="bg-brand-red text-white p-3 rounded-full">
                <Palette size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold font-display">1. Peça e Receba</h3>
                <p className="text-gray-600">Peça qualquer pizza e receba nossa caixa especial com desenhos para colorir.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-brand-red text-white p-3 rounded-full">
                <Camera size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold font-display">2. Pinte e Fotografe</h3>
                <p className="text-gray-600">Deixe a criatividade rolar! Tire uma foto bem bonita da obra de arte.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-brand-red text-white p-3 rounded-full">
                <Gift size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold font-display">3. Marque a Gente</h3>
                <p className="text-gray-600">Poste no Instagram marcando @necos_pizzas. As melhores artes ganham prêmios deliciosos!</p>
              </div>
            </div>

            <div className="pt-4">
              <button className="bg-brand-orange text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-orange-600 transition-colors">
                Ver Galeria dos Pequenos
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KidsSection;