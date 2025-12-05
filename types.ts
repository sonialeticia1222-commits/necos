export enum PizzaCategory {
  TRADICIONAL = 'Tradicional',
  ESPECIAL = 'Especial',
  DOCE = 'Doce'
}

export interface Pizza {
  id: number;
  name: string;
  description: string;
  price: string;
  category: PizzaCategory;
  image: string;
  popular?: boolean;
}

export interface Review {
  id: number;
  name: string;
  comment: string;
  stars: number;
  location: string;
}

export interface Promotion {
  id: number;
  title: string;
  description: string;
  day: string;
  icon: string;
}