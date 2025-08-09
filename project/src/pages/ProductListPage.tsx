import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Grid, List, ChevronDown } from 'lucide-react';
import { products, brands } from '../data/products';
import ProductCard from '../components/ProductCard';
import Breadcrumb from '../components/Breadcrumb';

const ProductListPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [showVerifiedOnly, setShowVerifiedOnly] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [condition, setCondition] = useState('any');
  const [selectedRatings, setSelectedRatings] = useState<number[]>([]);

  const searchQuery = searchParams.get('search') || '';

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Brand filter
    if (selectedBrands.length > 0) {
      filtered = filtered.filter(product => selectedBrands.includes(product.brand));
    }

    // Price range filter
    filtered = filtered.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Verified seller filter
    if (showVerifiedOnly) {
      filtered = filtered.filter(product => product.seller.verified);
    }

    // Features filter
    if (selectedFeatures.length > 0) {
      filtered = filtered.filter(product =>
        selectedFeatures.some(feature => 
          product.features?.some(f => f.toLowerCase().includes(feature.toLowerCase()))
        )
      );
    }

    // Rating filter
    if (selectedRatings.length > 0) {
      filtered = filtered.filter(product =>
        selectedRatings.some(rating => Math.floor(product.rating) >= rating)
      );
    }

    return filtered;
  }, [searchQuery, selectedBrands, priceRange, showVerifiedOnly, selectedFeatures, selectedRatings]);

  const handleBrandChange = (brand: string) => {
    setSelectedBrands(prev =>
      prev.includes(brand)
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const handleFeatureChange = (feature: string) => {
    setSelectedFeatures(prev =>
      prev.includes(feature)
        ? prev.filter(f => f !== feature)
        : [...prev, feature]
    );
  };

  const handleRatingChange = (rating: number) => {
    setSelectedRatings(prev =>
      prev.includes(rating)
        ? prev.filter(r => r !== rating)
        : [...prev, rating]
    );
  };

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedFeatures([]);
    setPriceRange([0, 1000]);
    setCondition('any');
    setSelectedRatings([]);
    setShowVerifiedOnly(false);
  };

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Clothings', href: '/category/clothing' },
    { label: "Men's wear", href: '/category/mens-wear' },
    { label: searchQuery || 'Mobile accessory' }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Breadcrumb items={breadcrumbItems} />

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar */}
          <div className="lg:w-64 space-y-6">
            {/* Category */}
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold mb-4 flex items-center justify-between">
                Category
                <ChevronDown size={16} />
              </h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-blue-600 hover:underline">Mobile accessory</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600">Electronics</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600">Smartphones</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600">Modern tech</a></li>
                <li><a href="#" className="text-blue-600 hover:underline">See all</a></li>
              </ul>
            </div>

            {/* Brands */}
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold mb-4 flex items-center justify-between">
                Brands
                <ChevronDown size={16} />
              </h3>
              <div className="space-y-2">
                {brands.map(brand => (
                  <label key={brand} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => handleBrandChange(brand)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{brand}</span>
                  </label>
                ))}
                <button className="text-blue-600 text-sm hover:underline">See all</button>
              </div>
            </div>

            {/* Features */}
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold mb-4 flex items-center justify-between">
                Features
                <ChevronDown size={16} />
              </h3>
              <div className="space-y-2">
                {['Metallic', 'Plastic cover', '8GB Ram', 'Super power', 'Large Memory'].map(feature => (
                  <label key={feature} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={selectedFeatures.includes(feature)}
                      onChange={() => handleFeatureChange(feature)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </label>
                ))}
                <button className="text-blue-600 text-sm hover:underline">See all</button>
              </div>
            </div>

            {/* Price Range */}
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold mb-4 flex items-center justify-between">
                Price range
                <ChevronDown size={16} />
              </h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="flex-1"
                  />
                </div>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded text-sm"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 1000])}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded text-sm"
                  />
                </div>
                <button
                  onClick={() => setPriceRange([0, 1000])}
                  className="text-blue-600 text-sm hover:underline"
                >
                  Apply
                </button>
              </div>
            </div>

            {/* Condition */}
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold mb-4 flex items-center justify-between">
                Condition
                <ChevronDown size={16} />
              </h3>
              <div className="space-y-2">
                {[
                  { value: 'any', label: 'Any' },
                  { value: 'refurbished', label: 'Refurbished' },
                  { value: 'brand-new', label: 'Brand new' },
                  { value: 'old', label: 'Old items' }
                ].map(option => (
                  <label key={option.value} className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="condition"
                      value={option.value}
                      checked={condition === option.value}
                      onChange={(e) => setCondition(e.target.value)}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Ratings */}
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold mb-4 flex items-center justify-between">
                Ratings
                <ChevronDown size={16} />
              </h3>
              <div className="space-y-2">
                {[5, 4, 3, 2].map(rating => (
                  <label key={rating} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={selectedRatings.includes(rating)}
                      onChange={() => handleRatingChange(rating)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <div className="flex items-center">
                      {Array.from({ length: 5 }, (_, i) => (
                        <span key={i} className={`text-sm ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                          ★
                        </span>
                      ))}
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Header */}
            <div className="bg-white rounded-lg p-4 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600">
                    {filteredProducts.length} items in Mobile accessory
                  </span>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={showVerifiedOnly}
                      onChange={(e) => setShowVerifiedOnly(e.target.checked)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">Verified only</span>
                  </label>
                </div>
                
                <div className="flex items-center space-x-4">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Rating</option>
                  </select>
                  
                  <div className="flex items-center border border-gray-300 rounded">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-600'}`}
                    >
                      <Grid size={18} />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-600'}`}
                    >
                      <List size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Active Filters */}
              {(selectedBrands.length > 0 || selectedFeatures.length > 0 || showVerifiedOnly) && (
                <div className="flex flex-wrap items-center gap-2 mt-4">
                  {selectedBrands.map(brand => (
                    <span key={brand} className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                      {brand}
                      <button
                        onClick={() => handleBrandChange(brand)}
                        className="ml-2 text-blue-600 hover:text-blue-800"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  {selectedFeatures.map(feature => (
                    <span key={feature} className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-green-100 text-green-800">
                      {feature}
                      <button
                        onClick={() => handleFeatureChange(feature)}
                        className="ml-2 text-green-600 hover:text-green-800"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  <button
                    onClick={clearAllFilters}
                    className="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    Clear all filter
                  </button>
                </div>
              )}
            </div>

            {/* Products Grid/List */}
            <div className={
              viewMode === 'grid' 
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                : 'space-y-4'
            }>
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isListView={viewMode === 'list'}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center space-x-2 mt-8">
              <button className="px-3 py-2 text-gray-500 hover:text-blue-600">‹</button>
              <button className="px-3 py-2 bg-blue-600 text-white rounded">1</button>
              <button className="px-3 py-2 text-gray-700 hover:text-blue-600">2</button>
              <button className="px-3 py-2 text-gray-700 hover:text-blue-600">3</button>
              <button className="px-3 py-2 text-gray-500 hover:text-blue-600">›</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductListPage;