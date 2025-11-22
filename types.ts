export interface Marketplaces {
  escrow?: string;
  godaddy?: string;
  sedo?: string;
  daaz?: string;
  spaceship?: string;
  dan?: string;
}

export interface Domain {
  id: string;
  name: string;
  price: number;
  currency: string;
  description: string; // Keep main description in English as official
  category: string;
  isFeatured?: boolean;
  views: number;
  registrar: string;
  age: number; // changed to number for easier translation
  extension: string;
  marketplaces: Marketplaces;
}

export interface InquiryForm {
  name: string;
  email: string;
  offer: string;
  message: string;
}

export type Language = 'en' | 'ar' | 'fr' | 'es' | 'de';
