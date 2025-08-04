// Common types for the application
export interface User {
  id: string;
  name: string;
  email: string;
  uid?: string;
  avatar?: string;
  collectionCount?: number;
}

// Labubu specific types
export interface LabubuItem {
  id: string;
  name: string;
  series: string;
  image: string;
  rarity: 'common' | 'limited' | 'rare' | 'special';
  probability: number;
  price: number;
  description?: string;
  obtainedAt?: string;
}

export interface LabubuSeries {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  items: LabubuItem[];
  status: 'presale' | 'selling' | 'soldout' | 'drawing';
}

export interface DrawResult {
  success: boolean;
  item?: LabubuItem;
  animation?: boolean;
}

export interface UserCollection {
  userId: string;
  items: LabubuItem[];
  totalCount: number;
}