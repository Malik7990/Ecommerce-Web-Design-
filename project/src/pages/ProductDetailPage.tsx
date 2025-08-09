import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Heart, MessageCircle, Shield, Globe, ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../contexts/CartContext';
import ProductCard from '../components/ProductCard';
import Breadcrumb from '../components/Breadcrumb';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { dispatch } = useCart();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedTab, setSelectedTab] = useState('description');
  const [quantity, setQuantity] = useState(1);
  const [notification, setNotification] = useState<{ message: string; visible: boolean; image?: string }>({ message: '', visible: false });

  const product = products.find(p => p.id === id);
  const relatedProducts = products.filter(p => p.id !== id && p.category === product?.category).slice(0, 6);
  const recommendedProducts = products.filter(p => p.id !== id).slice(0, 5);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h1>
          <Link to="/" className="text-blue-600 hover:underline">Return to home</Link>
        </div>
      </div>
    );
  }

  const images = product.images || [product.image];

  const handleAddToCart = () => {
    dispatch({
      type: 'ADD_ITEM',
      payload: { product, quantity }
    });
    setNotification({ 
      message: 'You added all the items!', 
      visible: true, 
      image: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==' // Placeholder base64 image
    });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
      />
    ));
  };

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Clothings', href: '/category/clothing' },
    { label: "Men's wear", href: '/category/mens-wear' },
    { label: 'Summer clothing' }
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (notification.visible) {
      timer = setTimeout(() => {
        setNotification(prev => ({ ...prev, visible: false }));
      }, 3000); // Show for 3 seconds
    }
    return () => clearTimeout(timer);
  }, [notification.visible]);

  return (
    <div className="bg-gray-50 min-h-screen relative">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Breadcrumb items={breadcrumbItems} />

        <div className="bg-white rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Product Images */}
            <div>
              <div className="mb-4">
                <img
                  src={images[selectedImageIndex]}
                  alt={product.name}
                  className="w-full h-96 object-cover rounded-lg"
                />
              </div>
              <div className="flex space-x-2">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`w-16 h-16 rounded border-2 overflow-hidden ${
                      selectedImageIndex === index ? 'border-blue-600' : 'border-gray-200'
                    }`}
                  >
                    <img src={image} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              {product.inStock && (
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-green-600 text-sm font-medium">In stock</span>
                </div>
              )}

              <h1 className="text-2xl font-bold text-gray-900 mb-4">{product.name}</h1>

              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  {renderStars(product.rating)}
                </div>
                <span className="text-sm text-gray-600">{product.rating}</span>
                <span className="text-sm text-gray-600">• {product.reviews} reviews</span>
                <span className="text-sm text-gray-600">• 154 sold</span>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <div className="text-3xl font-bold text-red-600">${product.price.toFixed(2)}</div>
                <div className="text-lg text-gray-500 line-through">${(product.originalPrice || product.price * 1.2).toFixed(2)}</div>
                <div className="text-sm text-gray-600">50-100 pcs</div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                <div>
                  <span className="text-gray-600">Price:</span>
                  <span className="ml-2">Negotiable</span>
                </div>
                <div>
                  <span className="text-gray-600">Type:</span>
                  <span className="ml-2">Classic shoes</span>
                </div>
                <div>
                  <span className="text-gray-600">Material:</span>
                  <span className="ml-2">Plastic material</span>
                </div>
                <div>
                  <span className="text-gray-600">Design:</span>
                  <span className="ml-2">Modern nice</span>
                </div>
                <div>
                  <span className="text-gray-600">Customization:</span>
                  <span className="ml-2">Customized logo and design custom packages</span>
                </div>
                <div>
                  <span className="text-gray-600">Protection:</span>
                  <span className="ml-2">Refund Policy</span>
                </div>
                <div>
                  <span className="text-gray-600">Warranty:</span>
                  <span className="ml-2">2 years full warranty</span>
                </div>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center border border-gray-300 rounded">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-gray-600 hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 border-x border-gray-300">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-gray-600 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-blue-600 text-white py-3 px-6 rounded hover:bg-blue-700"
                >
                  Send inquiry
                </button>
              </div>

              <button className="w-full border border-gray-300 text-gray-700 py-3 px-6 rounded hover:bg-gray-50 mb-6">
                Seller's profile
              </button>

              <button className="flex items-center space-x-2 text-blue-600 hover:underline">
                <Heart size={18} />
                <span>Save for later</span>
              </button>
            </div>
          </div>
        </div>

        {/* Supplier Info */}
        <div className="bg-white rounded-lg p-6 mb-8">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
              <span className="text-teal-600 font-bold">R</span>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">Supplier</h3>
              <p className="text-gray-600">{product.seller.name}</p>
            </div>
            <div className="text-right text-sm text-gray-600">
              <div className="flex items-center space-x-1 mb-1">
                <span>🇩🇪</span>
                <span>{product.seller.country}</span>
              </div>
              {product.seller.verified && (
                <div className="flex items-center space-x-1 mb-1">
                  <Shield size={14} className="text-blue-600" />
                  <span>Verified Seller</span>
                </div>
              )}
              {product.seller.worldwideShipping && (
                <div className="flex items-center space-x-1">
                  <Globe size={14} className="text-green-600" />
                  <span>Worldwide shipping</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {['description', 'reviews', 'shipping', 'about-seller'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab)}
                  className={`py-4 border-b-2 font-medium text-sm capitalize ${
                    selectedTab === tab
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.replace('-', ' ')}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {selectedTab === 'description' && (
              <div>
                <p className="text-gray-700 mb-6">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                </p>
                
                {product.specifications && (
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                        <span className="text-gray-600">{key}</span>
                        <span className="font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {product.features && (
                  <div className="mt-6">
                    <h4 className="font-medium mb-4">Features:</h4>
                    <ul className="space-y-2">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-center space-x-2 text-sm text-gray-700">
                          <span className="text-green-600">✓</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {selectedTab === 'reviews' && (
              <div>
                <p className="text-gray-600">Reviews content would go here...</p>
              </div>
            )}

            {selectedTab === 'shipping' && (
              <div>
                <p className="text-gray-600">Shipping information would go here...</p>
              </div>
            )}

            {selectedTab === 'about-seller' && (
              <div>
                <p className="text-gray-600">Seller information would go here...</p>
              </div>
            )}
          </div>
        </div>

        {/* You may like */}
        <div className="bg-white rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-6">You may like</h2>
          <div className="space-y-4">
            {recommendedProducts.map((item) => (
              <div key={item.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{item.name}</h3>
                  <div className="text-sm text-gray-600">${item.price.toFixed(2)} - $99.50</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-6">Related products</h2>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {relatedProducts.map((product) => (
              <div key={product.id} className="text-center">
                <Link to={`/product/${product.id}`}>
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-24 object-cover rounded-lg mb-2 hover:scale-105 transition-transform"
                  />
                  <div className="text-sm font-medium text-gray-900">Product Name</div>
                  <div className="text-sm text-gray-600">${product.price.toFixed(2)}-$40.00</div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Promotional Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-teal-500 rounded-lg p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-2">Super discount on more than 100 USD</h2>
          <p className="text-blue-100 mb-4">Have you ever finally just write dummy info</p>
          <button className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600">
            Shop now
          </button>
        </div>
      </div>

      {/* Custom Notification at Middle */}
      {notification.visible && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 bg-white border border-gray-300 p-4 rounded-lg shadow-lg flex items-center justify-center space-x-2 text-center transition-all duration-300 ease-in-out animate-slide-fade">
          <img src={notification.image} alt="Notification" className="w-6 h-6" />
          <span className="text-gray-700">{notification.message} Proceed to checkout?</span>
          <button className="ml-2 bg-blue-600 text-white px-3 py-1 rounded text-sm">OK</button>
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;