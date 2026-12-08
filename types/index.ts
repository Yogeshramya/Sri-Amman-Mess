import type { LocalizedText } from '@/config/business';

export type Locale = 'en' | 'ta';

export type MenuCategorySlug =
  | 'breakfast'
  | 'veg-meals'
  | 'non-veg-meals'
  | 'side-dishes'
  | 'signature-specials';

export type FoodType = 'veg' | 'non-veg';

export interface MenuItem {
  id: string;
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
  category: MenuCategorySlug;
  foodType: FoodType;
  /** Price in INR, or null until confirmed by the restaurant */
  price: number | null;
  image: string;
  imageAlt: LocalizedText;
  isAvailable: boolean;
  isFeatured: boolean;
  isSignature: boolean;
  sortOrder: number;
  /** Optional confirmed meal inclusions or varieties */
  highlights?: {
    en: string[];
    ta: string[];
  };
}

export interface CategoryInfo {
  id: string;
  slug: Exclude<MenuCategorySlug, 'side-dishes' | 'signature-specials'> | 'fish-fry';
  menuFilter: MenuCategorySlug;
  href: string;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  foodType: FoodType | 'both';
}

export interface FAQItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
  /** Optional category tag for contextual display */
  section?: 'general' | 'breakfast' | 'meals' | 'fish-fry';
}

export interface CustomerReview {
  id: string;
  customerName: string;
  rating: number;
  content: LocalizedText;
  source?: string;
  date?: string;
  isVerified: boolean;
}

export type GalleryCategory =
  | 'all'
  | 'breakfast'
  | 'meals'
  | 'fish-fry'
  | 'side-dishes'
  | 'restaurant';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  image: string;
  alt: LocalizedText;
  caption: LocalizedText;
  width: number;
  height: number;
}
