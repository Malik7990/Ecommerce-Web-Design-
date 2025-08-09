import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-16">
      {/* Newsletter */}
      <div className="bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Subscribe on our newsletter</h3>
          <p className="text-gray-600 mb-4">Get daily news on upcoming offers from many suppliers all over the world</p>
          <div className="flex justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Email"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="px-6 py-2 bg-blue-600 text-white rounded-r-md hover:bg-blue-700">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-sm">B</span>
              </div>
              <span className="text-xl font-semibold text-blue-600">Brand</span>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Best information about the company gies here but now lorem ipsum is
            </p>
            <div className="flex space-x-3">
              <Facebook size={20} className="text-gray-400 hover:text-blue-600 cursor-pointer" />
              <Twitter size={20} className="text-gray-400 hover:text-blue-600 cursor-pointer" />
              <Linkedin size={20} className="text-gray-400 hover:text-blue-600 cursor-pointer" />
              <Instagram size={20} className="text-gray-400 hover:text-blue-600 cursor-pointer" />
              <Youtube size={20} className="text-gray-400 hover:text-blue-600 cursor-pointer" />
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">About</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/about" className="hover:text-blue-600">About Us</Link></li>
              <li><Link to="/find-store" className="hover:text-blue-600">Find store</Link></li>
              <li><Link to="/categories" className="hover:text-blue-600">Categories</Link></li>
              <li><Link to="/blogs" className="hover:text-blue-600">Blogs</Link></li>
            </ul>
          </div>

          {/* Partnership */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Partnership</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/about" className="hover:text-blue-600">About Us</Link></li>
              <li><Link to="/find-store" className="hover:text-blue-600">Find store</Link></li>
              <li><Link to="/categories" className="hover:text-blue-600">Categories</Link></li>
              <li><Link to="/blogs" className="hover:text-blue-600">Blogs</Link></li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Information</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/help" className="hover:text-blue-600">Help Center</Link></li>
              <li><Link to="/money-refund" className="hover:text-blue-600">Money Refund</Link></li>
              <li><Link to="/shipping" className="hover:text-blue-600">Shipping</Link></li>
              <li><Link to="/contact" className="hover:text-blue-600">Contact us</Link></li>
            </ul>
          </div>

          {/* For users */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">For users</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/login" className="hover:text-blue-600">Login</Link></li>
              <li><Link to="/register" className="hover:text-blue-600">Register</Link></li>
              <li><Link to="/settings" className="hover:text-blue-600">Settings</Link></li>
              <li><Link to="/orders" className="hover:text-blue-600">My Orders</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <p className="text-sm text-gray-600">© 2023 Ecommerce.</p>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">🇺🇸 English</span>
            </div>
          </div>
          <div className="flex space-x-4">
            <div className="bg-black text-white px-3 py-1 rounded text-xs">App Store</div>
            <div className="bg-black text-white px-3 py-1 rounded text-xs">Google Play</div>
          </div>
        </div>
      </div>

      
    </footer>
  );
};

export default Footer;