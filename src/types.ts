export type ProductCategory = 'coffee' | 'frappuccino' | 'refreshers' | 'food' | 'merchandise';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  calories: number;
  image: string;
  starsRequired?: number; // Stars required to redeem this item
  customizable?: boolean;
  tags?: string[];
}

export interface CartItem {
  cartId: string; // Unique ID for items in the cart
  product: Product;
  quantity: number;
  selectedSize: 'Short' | 'Tall' | 'Grande' | 'Venti';
  selectedSweetness: 'None' | 'Subtle' | 'Standard' | 'Extra';
  selectedMilk: 'None' | 'Whole' | 'Oat' | 'Almond' | 'Soy' | 'Coconut';
  selectedIce: 'None' | 'Light' | 'Standard' | 'Extra';
  specialInstructions?: string;
}

export interface RewardTier {
  stars: number;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  comment: string;
  rating: number;
  location: string;
  avatar: string;
}

export interface Store {
  id: string;
  name: string;
  address: string;
  city: string;
  hours: string;
  latitude: number;
  longitude: number;
  driveThru: boolean;
  mobileOrder: boolean;
  amenities: string[];
}

export interface AIPreference {
  mood: string;
  flavorProfile: string;
  temperaturePreference: 'hot' | 'iced' | 'any';
}

export interface RecommendationResponse {
  recommendedBeverage: {
    name: string;
    description: string;
    pairingDescription: string;
    customizationSecret: string;
    estimatedCalories: number;
    visualTone: string;
  };
  matchingMenuIds: string[]; // matched with our real products
}
