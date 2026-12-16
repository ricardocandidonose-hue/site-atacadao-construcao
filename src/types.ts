export type CategoryId = 
  | 'tintas' 
  | 'eletrica' 
  | 'hidraulica' 
  | 'loucas' 
  | 'impermeabilizacao' 
  | 'ferramentas';

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  description: string;
  tagline: string;
  iconName: string;
}

export interface Product {
  id: string;
  name: string;
  categoryId: CategoryId;
  categoryName: string;
  description: string;
  specs: string[];
  priceFormatted: string;
  isPopular?: boolean;
  badge?: string;
  image: string;
  inStock: boolean;
  unit: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface HeroSlide {
  id: number;
  title: string;
  highlight: string;
  description: string;
  badge: string;
  image: string;
  ctaText: string;
  categoryLink: CategoryId;
}
