export type ProductCategory = 'todos' | 'tenis' | 'casual' | 'esportivo' | 'botas';

export interface Product {
  id: string;
  name: string;
  category: 'tenis' | 'casual' | 'esportivo' | 'botas';
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  description: string;
  sizes?: number[];
  colors?: string[];
  inStock: boolean;
}

export interface StoreDifferential {
  id: string;
  iconName: string;
  title: string;
  description: string;
}

export interface InstagramPost {
  id: string;
  image: string;
  alt: string;
  likes: number;
  caption: string;
}

export interface StoreConfig {
  name: string;
  tagline: string;
  subtagline: string;
  whatsappNumber: string; // e.g. "5551985662105"
  whatsappFormatted: string; // e.g. "+55 51 98566-2105"
  whatsappBaseUrl: string;
  instagramHandle: string; // e.g. "@patiller.calcados"
  instagramUrl: string;
  address: {
    title: string;
    placeholderLabel: string;
    street: string;
    city: string;
    state: string;
    hours: string;
    phone: string;
    googleMapsEmbedSrc: string;
    googleMapsDirectionsUrl: string;
  };
  about: {
    title: string;
    paragraph1: string;
    paragraph2: string;
    highlights: string[];
    stats: Array<{ label: string; value: string }>;
  };
}
