import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Mens Long Sleeve T-shirt Cotton Base Layer Slim Muscle',
    price: 78.00,
    originalPrice: 98.00,
    image: 'https://images.pexels.com/photos/1018911/pexels-photo-1018911.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    images: [
      'https://images.pexels.com/photos/1018911/pexels-photo-1018911.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      'https://images.pexels.com/photos/769733/pexels-photo-769733.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop'
    ],
    rating: 4.5,
    reviews: 32,
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    category: 'Clothing',
    brand: 'Brand A',
    inStock: true,
    features: [
      'Some great feature name here',
      'Lorem ipsum dolor sit amet, consectetur',
      'Duis aute irure dolor in reprehenderit',
      'Some great feature name here'
    ],
    specifications: {
      'Model': '#9786867',
      'Style': 'Classic style',
      'Certificate': 'ISO-898921212',
      'Size': '34mm x 450mm x 19mm',
      'Memory': '36GB RAM'
    },
    seller: {
      name: 'Guangxi Trading LLC',
      country: 'Germany, Berlin',
      verified: true,
      worldwideShipping: true
    }
  },
  {
    id: '2',
    name: 'Canon Cinema EOS 2000, Black 10x zoom',
    price: 998.00,
    originalPrice: 1128.00,
    image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    rating: 4.0,
    reviews: 154,
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua',
    category: 'Electronics',
    brand: 'Canon',
    inStock: true,
    seller: {
      name: 'Electronics Pro',
      country: 'USA, California',
      verified: true,
      worldwideShipping: true
    }
  },
  {
    id: '3',
    name: 'GoPro HERO6 4K Action Camera - Black',
    price: 99.50,
    originalPrice: 129.50,
    image: 'https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    rating: 4.7,
    reviews: 73,
    description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit',
    category: 'Electronics',
    brand: 'GoPro',
    inStock: true,
    seller: {
      name: 'Action Gear Store',
      country: 'UK, London',
      verified: true,
      worldwideShipping: true
    }
  },
  {
    id: '4',
    name: 'Smart Watch Series 7',
    price: 99.50,
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    rating: 4.5,
    reviews: 128,
    description: 'Advanced smartwatch with health monitoring features',
    category: 'Electronics',
    brand: 'Apple',
    inStock: true,
    seller: {
      name: 'Tech Solutions',
      country: 'USA, New York',
      verified: true,
      worldwideShipping: true
    }
  },
  {
    id: '5',
    name: 'MacBook Pro 16-inch',
    price: 99.50,
    image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    rating: 4.8,
    reviews: 95,
    description: 'Professional laptop for creative work',
    category: 'Electronics',
    brand: 'Apple',
    inStock: true,
    seller: {
      name: 'Apple Store',
      country: 'USA, California',
      verified: true,
      worldwideShipping: true
    }
  },
  {
    id: '6',
    name: 'Gaming Headphones',
    price: 99.50,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    rating: 4.3,
    reviews: 67,
    description: 'High-quality gaming headphones with surround sound',
    category: 'Electronics',
    brand: 'Gaming Pro',
    inStock: true,
    seller: {
      name: 'Gaming Store',
      country: 'Germany, Munich',
      verified: true,
      worldwideShipping: true
    }
  },
  {
    id: '7',
    name: 'Men Blazers Sets Elegant Formal',
    price: 170.50,
    image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    rating: 4.2,
    reviews: 45,
    description: 'Professional blazer set for formal occasions',
    category: 'Clothing',
    brand: 'Formal Wear',
    inStock: true,
    seller: {
      name: 'Fashion House',
      country: 'Italy, Milan',
      verified: true,
      worldwideShipping: true
    }
  },
  {
    id: '8',
    name: 'Leather Jacket Brown',
    price: 210.30,
    image: 'https://images.pexels.com/photos/1124466/pexels-photo-1124466.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    rating: 4.6,
    reviews: 89,
    description: 'Premium leather jacket for casual wear',
    category: 'Clothing',
    brand: 'Leather Co',
    inStock: true,
    seller: {
      name: 'Leather Goods',
      country: 'USA, Texas',
      verified: true,
      worldwideShipping: true
    }
  },
  {
    id: '9',
    name: 'Blue Suit Formal',
    price: 312.50,
    image: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    rating: 4.4,
    reviews: 34,
    description: 'Elegant blue suit for business and formal events',
    category: 'Clothing',
    brand: 'Suit Master',
    inStock: true,
    seller: {
      name: 'Business Attire',
      country: 'UK, London',
      verified: true,
      worldwideShipping: true
    }
  }
];

export const categories = [
  'All category',
  'Automobiles',
  'Clothes and wear',
  'Home interiors',
  'Computer and tech',
  'Tools, equipments',
  'Sports and outdoor',
  'Animal and pets',
  'Machinery tools',
  'More category'
];

export const brands = ['Samsung', 'Apple', 'Poco', 'Metallic', 'Huawei', 'Lenovo'];

export const savedItems: Product[] = [
  {
    id: 's1',
    name: 'GoPro HERO6 4K Action Camera - Black',
    price: 99.50,
    image: 'https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    rating: 4.7,
    reviews: 73,
    description: 'Action camera for adventure photography',
    category: 'Electronics',
    brand: 'GoPro',
    inStock: true,
    seller: {
      name: 'Action Gear Store',
      country: 'UK, London',
      verified: true,
      worldwideShipping: true
    }
  },
  {
    id: 's2',
    name: 'iPhone 12 Blue',
    price: 99.50,
    image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    rating: 4.8,
    reviews: 245,
    description: 'Latest iPhone with advanced features',
    category: 'Electronics',
    brand: 'Apple',
    inStock: true,
    seller: {
      name: 'Apple Store',
      country: 'USA, California',
      verified: true,
      worldwideShipping: true
    }
  }
];
