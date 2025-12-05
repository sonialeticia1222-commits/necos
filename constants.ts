import { Pizza, PizzaCategory, Promotion, Review } from './types';
import { Pizza as PizzaIcon, Calendar, Star, Truck } from 'lucide-react';

export const WHATSAPP_NUMBER = "5544999999999"; // Replace with real number
export const LOCATION_ADDRESS = "Rua Papa São Cornélio, 155, Jesuítas - PR";

export const MENU_ITEMS: Pizza[] = [
  {
    id: 1,
    name: "Moda da Casa Neco's",
    description: "Molho especial, mussarela, presunto, calabresa, bacon, milho, palmito e azeitonas.",
    price: "R$ 65,00",
    category: PizzaCategory.ESPECIAL,
    image: "https://picsum.photos/id/1080/400/300",
    popular: true
  },
  {
    id: 2,
    name: "Calabresa Acebolada",
    description: "Molho de tomate, mussarela, calabresa fatiada e cebola roxa.",
    price: "R$ 55,00",
    category: PizzaCategory.TRADICIONAL,
    image: "https://picsum.photos/id/82/400/300"
  },
  {
    id: 3,
    name: "Frango com Catupiry",
    description: "Frango desfiado temperado, coberto com o legítimo Catupiry e milho.",
    price: "R$ 60,00",
    category: PizzaCategory.TRADICIONAL,
    image: "https://picsum.photos/id/312/400/300"
  },
  {
    id: 4,
    name: "Vulcão de Chocolate",
    description: "Chocolate ao leite, morangos frescos e borda vulcão recheada de chocolate.",
    price: "R$ 58,00",
    category: PizzaCategory.DOCE,
    image: "https://picsum.photos/id/429/400/300",
    popular: true
  },
  {
    id: 5,
    name: "Sensação",
    description: "Chocolate branco, chocolate preto e raspas de morango.",
    price: "R$ 55,00",
    category: PizzaCategory.DOCE,
    image: "https://picsum.photos/id/425/400/300"
  },
  {
    id: 6,
    name: "Portuguesa Premium",
    description: "Mussarela, presunto, ovos, cebola, ervilha e palmito.",
    price: "R$ 62,00",
    category: PizzaCategory.TRADICIONAL,
    image: "https://picsum.photos/id/292/400/300"
  }
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Maria Silva",
    location: "Jesuítas",
    stars: 5,
    comment: "Minhas filhas amaram a caixa de colorir! A pizza estava deliciosa e chegou quentinha."
  },
  {
    id: 2,
    name: "João Pereira",
    location: "Assis Chateaubriand",
    stars: 5,
    comment: "Vale muito a pena pedir, mesmo sendo de Assis. A borda recheada é sensacional."
  },
  {
    id: 3,
    name: "Ana Costa",
    location: "Jesuítas",
    stars: 5,
    comment: "Melhor pizza da cidade. O atendimento no WhatsApp é super rápido."
  }
];

export const PROMOTIONS: Promotion[] = [
  {
    id: 1,
    title: "Terça da Borda",
    description: "Borda recheada GRÁTIS na compra de qualquer pizza Grande.",
    day: "Terça-feira",
    icon: "pizza"
  },
  {
    id: 2,
    title: "Combo Família",
    description: "1 Pizza G + 1 Pizza Doce P + Refri por preço especial.",
    day: "Todo dia",
    icon: "calendar"
  },
  {
    id: 3,
    title: "Entrega Grátis",
    description: "Para Jesuítas e Assis em pedidos acima de R$ 100.",
    day: "Quarta-feira",
    icon: "truck"
  }
];