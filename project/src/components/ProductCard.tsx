import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isListView?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, isListView = false }) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        className={i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
      />
    ));
  };

  if (isListView) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
        <div className="flex space-x-4">
          <Link to={`/product/${product.id}`} className="flex-shrink-0">
            <img
              src={product.image}
              alt={product.name}
              className="w-24 h-24 object-cover rounded-lg"
            />
          </Link>
          <div className="flex-1 min-w-0">
            <Link to={`/product/${product.id}`} className="block">
              <h3 className="font-semibold text-gray-900 hover:text-blue-600 line-clamp-2">
                {product.name}
              </h3>
            </Link>
            <div className="flex items-center space-x-2 mt-1">
              <div className="flex items-center">
                {renderStars(product.rating)}
              </div>
              <span className="text-sm text-gray-500">{product.rating}</span>
              <span className="text-sm text-gray-500">• {product.orders || 154} orders</span>
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Free Shipping</span>
            </div>
            <p className="text-gray-600 text-sm mt-2 line-clamp-2">{product.description}</p>
            <Link to={`/product/${product.id}`} className="text-blue-600 text-sm hover:underline">
              View details
            </Link>
          </div>
          <div className="flex flex-col items-end space-y-2">
            <div className="text-right">
              <div className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</div>
              {product.originalPrice && (
                <div className="text-sm text-gray-500 line-through">
                  ${product.originalPrice.toFixed(2)}
                </div>
              )}
            </div>
            <button className="p-2 text-gray-400 hover:text-red-500">
              <Heart size={20} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow group">
      <Link to={`/product/${product.id}`} className="block relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md text-gray-400 hover:text-red-500">
          <Heart size={16} />
        </button>
      </Link>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</div>
          {product.originalPrice && (
            <div className="text-sm text-gray-500 line-through">
              ${product.originalPrice.toFixed(2)}
            </div>
          )}
        </div>
        <div className="flex items-center space-x-2 mb-2">
          <div className="flex items-center">
            {renderStars(product.rating)}
          </div>
          <span className="text-sm text-gray-500">{product.rating}</span>
        </div>
        <Link to={`/product/${product.id}`} className="block">
          <h3 className="font-medium text-gray-900 hover:text-blue-600 line-clamp-2 mb-2">
            {product.name}
          </h3>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;