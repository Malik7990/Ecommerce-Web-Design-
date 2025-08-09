import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, MessageCircle, Truck, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { savedItems } from '../data/products';

const CartPage: React.FC = () => {
  const { state, dispatch } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [notification, setNotification] = useState<{ message: string; visible: boolean }>({ message: '', visible: false });

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity: Math.max(1, quantity) } });
  };

  const removeItem = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  };

  const applyCoupon = () => {
    console.log('Apply coupon:', couponCode);
  };

  const moveToCart = (productId: string) => {
    const product = savedItems.find(item => item.id === productId);
    if (product) {
      console.log('Adding to cart:', product.name); // Debug log
      dispatch({ type: 'ADD_ITEM', payload: { product, quantity: 1 } });
      setNotification({ message: `Added ${product.name} to your cart!`, visible: true });
    }
  };

  useEffect(() => {
    if (notification.visible) {
      const timer = setTimeout(() => {
        setNotification({ message: '', visible: false });
      }, 3000); // Hide after 3 seconds
      return () => clearTimeout(timer);
    }
  }, [notification.visible]);

  const subtotal = state.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const discount = 60.00;
  const tax = 14.00;
  const total = subtotal - discount + tax;

  return (
    <div className="bg-gray-50 min-h-screen relative">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-gray-900">My cart ({state.items.length})</h1>
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <span>Profile</span>
            </div>
            <div className="flex items-center space-x-1">
              <MessageCircle size={16} />
              <span>Message</span>
            </div>
            <div className="flex items-center space-x-1">
              <span>Orders</span>
            </div>
            <div className="flex items-center space-x-1">
              <ShoppingCart size={16} />
              <span>My cart</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {state.items.length > 0 ? (
              state.items.map((item) => (
                <div key={item.id} className="bg-white rounded-lg p-6">
                  <div className="flex items-start space-x-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-2">{item.product.name}</h3>
                      <div className="text-sm text-gray-600 mb-4">
                        Seller: {item.product.seller.name} ({item.product.seller.country})
                      </div>
                      <div className="flex items-center space-x-4">
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-red-600 text-sm hover:underline"
                        >
                          Remove
                        </button>
                        <button className="text-blue-600 text-sm hover:underline">
                          Save for later
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-gray-900 mb-4">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">Qty:</span>
                        <select
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                          className="border border-gray-300 rounded px-2 py-1 text-sm"
                        >
                          {Array.from({ length: 10 }, (_, i) => (
                            <option key={i + 1} value={i + 1}>{i + 1}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-gray-500">Your cart is empty.</div>
            )}

            <Link
              to="/"
              className="inline-flex items-center space-x-2 text-blue-600 hover:underline"
            >
              <ArrowLeft size={16} />
              <span>Back to shop</span>
            </Link>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            {/* Coupon */}
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Have a coupon?</h3>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Add coupon"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={applyCoupon}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Apply
                </button>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white rounded-lg p-6">
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Discount:</span>
                  <span className="font-medium text-red-600">-${discount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax:</span>
                  <span className="font-medium text-green-600">+${tax.toFixed(2)}</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 mb-4">
                Checkout
              </button>

              <div className="flex justify-center space-x-2">
                <img src="/api/placeholder/30/20" alt="Payment" className="h-5" />
                <img src="/api/placeholder/30/20" alt="Payment" className="h-5" />
                <img src="/api/placeholder/30/20" alt="Payment" className="h-5" />
                <img src="/api/placeholder/30/20" alt="Payment" className="h-5" />
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 text-center text-sm">
              <div className="flex flex-col items-center space-y-2">
                <Shield size={24} className="text-gray-400" />
                <div>
                  <div className="font-medium">Secure payment</div>
                  <div className="text-gray-600">Have you ever finally just</div>
                </div>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <MessageCircle size={24} className="text-gray-400" />
                <div>
                  <div className="font-medium">Customer support</div>
                  <div className="text-gray-600">Have you ever finally just</div>
                </div>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <Truck size={24} className="text-gray-400" />
                <div>
                  <div className="font-medium">Free delivery</div>
                  <div className="text-gray-600">Have you ever finally just</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Saved for Later */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Saved for later</h2>
            <Link to="/cart" className="text-blue-600 hover:underline">Remove all</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {savedItems.map((item) => (
              <div key={item.id} className="bg-white rounded-lg p-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <div className="text-xl font-bold text-gray-900 mb-2">
                  ${item.price.toFixed(2)}
                </div>
                <h3 className="font-medium text-gray-900 mb-4 line-clamp-2">
                  {item.name}
                </h3>
                <button
                  onClick={() => moveToCart(item.id)}
                  className="w-full flex items-center justify-center space-x-2 text-blue-600 border border-blue-600 py-2 rounded hover:bg-blue-50"
                >
                  <ShoppingCart size={16} />
                  <span>Move to cart</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Promotional Banner */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-teal-500 rounded-lg p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-2">Super discount on more than 100 USD</h2>
          <p className="text-blue-100 mb-4">Have you ever finally just write dummy info</p>
          <button className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600">
            Shop now
          </button>
        </div>
      </div>

      {/* Custom Notification at Bottom */}
      {notification.visible && (
        <div className="fixed bottom-0 left-0 w-full bg-green-600 text-white p-4 text-center z-50 animate-slide-up">
          {notification.message}
        </div>
      )}
    </div>
  );
};

export default CartPage;