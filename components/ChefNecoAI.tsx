import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, MessageCircle, Send } from 'lucide-react';
import { MENU_ITEMS } from '../constants';

const ChefNecoAI: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // NOTE: In a production app, the API key should be handled via a secure proxy.
  // We use process.env.API_KEY as per instructions.
  const apiKey = process.env.API_KEY;

  const handleAskChef = async () => {
    if (!input.trim()) return;
    if (!apiKey) {
      setResponse("Ops! O Chef Neco está numa pausa para o café (API Key não configurada).");
      return;
    }

    setLoading(true);
    setResponse('');

    try {
      const ai = new GoogleGenAI({ apiKey });
      
      const menuContext = MENU_ITEMS.map(item => `${item.name} (${item.category}): ${item.description}`).join('; ');
      
      const prompt = `
        Você é o "Chef Neco", o mascote urso pizzaiolo simpático e engraçado da Neco's Pizzas.
        Seu objetivo é recomendar uma pizza do cardápio abaixo baseado no que o cliente diz.
        Cardápio: ${menuContext}.
        
        O cliente disse: "${input}".
        
        Responda de forma curta (máximo 2 frases), divertida, use emojis de urso ou pizza, e sugira UMA pizza específica do cardápio.
      `;

      const result = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      setResponse(result.text || "Hmm, não consegui pensar em nada agora. Que tal uma Moda da Casa?");
    } catch (error) {
      console.error(error);
      setResponse("O forno está muito quente e interferiu no meu pensamento! Tente de novo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-chef" className="py-12 bg-brand-dark text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 p-12 opacity-10">
        <Sparkles size={120} />
      </div>

      <div className="container mx-auto px-4 text-center">
        <div className="inline-block bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20 max-w-2xl w-full">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="bg-brand-yellow p-2 rounded-full text-brand-dark">
              <span className="text-3xl" role="img" aria-label="bear chef">👨‍🍳</span>
            </div>
            <h2 className="text-2xl font-display font-bold">Chef Neco AI</h2>
          </div>
          
          <p className="mb-6 text-gray-300">
            Não sabe o que pedir? Diga como você está se sentindo (ex: "Quero algo doce", "Estou com muita fome") e eu sugiro a pizza perfeita!
          </p>

          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAskChef()}
              placeholder="Ex: Tô triste, preciso de chocolate..."
              className="w-full bg-brand-dark border border-gray-600 rounded-full py-3 px-6 pr-12 text-white focus:outline-none focus:border-brand-yellow transition-colors"
            />
            <button 
              onClick={handleAskChef}
              disabled={loading}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-brand-yellow text-brand-dark p-2 rounded-full hover:bg-white transition-colors disabled:opacity-50"
            >
              {loading ? <Sparkles className="animate-spin" size={20} /> : <Send size={20} />}
            </button>
          </div>

          {response && (
            <div className="mt-6 bg-white/10 p-4 rounded-xl text-left border-l-4 border-brand-yellow animate-fade-in">
              <p className="font-display text-lg">🐻 <span className="font-bold">Chef Neco diz:</span></p>
              <p className="text-gray-200 mt-1">{response}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ChefNecoAI;