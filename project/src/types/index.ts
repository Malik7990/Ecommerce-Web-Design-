export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  rating: number;
  reviews: number;
  description: string;
  category: string;
  brand: string;
  inStock: boolean;
  features?: string[];
  specifications?: { [key: string]: string };
  seller: {
    name: string;
    country: string;
    verified: boolean;
    worldwideShipping: boolean;
  };
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  size?: string;
  color?: string;
}

export interface Filter {
  brands: string[];
  priceRange: [number, number];
  features: string[];
  ratings: number[];
  condition: string[];
}