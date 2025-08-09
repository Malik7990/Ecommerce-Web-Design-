import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, MessageCircle, Heart, ShoppingCart, Menu, Globe, ChevronDown } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { categories } from '../data/products';

const Header: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All category');
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [isLanguageCountryDropdownOpen, setIsLanguageCountryDropdownOpen] = useState(false);
  const { state } = useCart();
  const navigate = useNavigate();

  const [selectedLanguageCountry, setSelectedLanguageCountry] = useState({ language: 'English', currency: 'USD', country: 'Germany', flag: 'https://flagcdn.com/de.svg' });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLanguageCountryChange = (language: string, currency: string, country: string, flag: string) => {
    setSelectedLanguageCountry({ language, currency, country, flag });
    setIsLanguageCountryDropdownOpen(false);
  };

  return (
    <header className="bg-white shadow-sm">
      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">B</span>
            </div>
            <span className="text-xl font-semibold text-blue-600">Brand</span>
          </Link>

          {/* Search */}
          <form onSubmit={handleSearch} className="flex-1 max-w-2xl mx-8">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
                  className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-full bg-gray-50 text-sm hover:bg-gray-100"
                >
                  <span>{selectedCategory}</span>
                  <ChevronDown size={16} />
                </button>
                {isCategoryDropdownOpen && (
                  <div className="absolute top-full right-0 w-48 bg-white border border-gray-300 rounded-lg shadow-lg z-10 mt-1">
                    {categories && categories.length > 0 ? (
                      categories.map((category) => (
                        <button
                          key={category}
                          onClick={() => {
                            setSelectedCategory(category);
                            setIsCategoryDropdownOpen(false);
                          }}
                          className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 rounded-lg"
                        >
                          {category}
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-2 text-sm text-gray-500">No categories available</div>
                    )}
                  </div>
                )}
              </div>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 flex items-center"
              >
                <Search size={18} />
              </button>
            </div>
          </form>

          {/* User actions */}
          <div className="flex items-center space-x-4">
            <Link to="/profile" className="p-2 text-gray-600 hover:text-blue-600">
              <User size={20} />
            </Link>
            <Link to="/messages" className="p-2 text-gray-600 hover:text-blue-600">
              <MessageCircle size={20} />
            </Link>
            <Link to="/wishlist" className="p-2 text-gray-600 hover:text-blue-600">
              <Heart size={20} />
            </Link>
            <Link to="/cart" className="relative p-2 text-gray-600 hover:text-blue-600">
              <ShoppingCart size={20} />
              {state.items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {state.items.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center space-x-8">
              <button className="flex items-center space-x-2 text-gray-700 hover:text-blue-600">
                <Menu size={18} />
                <span>All category</span>
              </button>
              <Link to="/hot-offers" className="text-gray-700 hover:text-blue-600">Hot offers</Link>
              <Link to="/gift-boxes" className="text-gray-700 hover:text-blue-600">Gift boxes</Link>
              <Link to="/projects" className="text-gray-700 hover:text-blue-600">Projects</Link>
              <Link to="/menu-item" className="text-gray-700 hover:text-blue-600">Menu item</Link>
              <div className="flex items-center space-x-2 text-gray-700 hover:text-blue-600">
                <span>Help</span>
                <ChevronDown size={16} />
              </div>
            </div>
            <div className="relative">
              <button
                onClick={() => setIsLanguageCountryDropdownOpen(!isLanguageCountryDropdownOpen)}
                className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 text-sm"
              >
                <span>{selectedLanguageCountry.language}, {selectedLanguageCountry.currency}</span>
                <img src={selectedLanguageCountry.flag} alt={`${selectedLanguageCountry.country} flag`} className="w-5 h-5 object-cover" />
                <span>Ship to {selectedLanguageCountry.country}</span>
                <ChevronDown size={16} />
              </button>
              {isLanguageCountryDropdownOpen && (
                <div className="absolute right-0 top-full w-48 bg-white border border-gray-300 shadow-lg z-10">
                  <button
                    onClick={() => handleLanguageCountryChange('English', 'USD', 'USA', 'https://flagcdn.com/us.svg')}
                    className="flex items-center w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                  >
                    <img src="https://flagcdn.com/us.svg" alt="USA flag" className="w-5 h-5 mr-2" />
                    <span>English, USD - Ship to USA</span>
                  </button>
                  <button
                    onClick={() => handleLanguageCountryChange('German', 'EUR', 'Germany', 'https://flagcdn.com/de.svg')}
                    className="flex items-center w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                  >
                    <img src="https://flagcdn.com/de.svg" alt="Germany flag" className="w-5 h-5 mr-2" />
                    <span>German, EUR - Ship to Germany</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;