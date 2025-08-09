import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const HomePage: React.FC = () => {
  const featuredProducts = products.slice(0, 10);
  const deals = [
    { label: '04', desc: 'Days' },
    { label: '13', desc: 'Hour' },
    { label: '34', desc: 'Min' },
    { label: '56', desc: 'Sec' }
  ];

  const categories = [
    { name: 'Smart watches', image: 'https://i.pinimg.com/736x/a1/1c/75/a11c75cf492ca0987a8b9aa0525f7b4a.jpg?auto=compress&cs=tinysrgb&w=200', discount: '-25%' },
    { name: 'Laptops', image: 'https://i.pinimg.com/736x/69/f8/66/69f8664eb54f1d01d8f62e695f7585e7.jpg?auto=compress&cs=tinysrgb&w=200', discount: '-15%' },
    { name: 'Sofas', image: 'https://i.pinimg.com/1200x/0b/30/ab/0b30aba482d289418f887076b8ecae94.jpg?auto=compress&cs=tinysrgb&w=200', discount: '-40%' },
    { name: 'Headphones', image: 'https://i.pinimg.com/736x/b6/dc/b2/b6dcb270eae6458889dc4f9b3d35cb56.jpg?auto=compress&cs=tinysrgb&w=200', discount: '-25%' },
    { name: 'Canon cameras', image: 'https://i.pinimg.com/1200x/e9/1f/59/e91f59ed85a702d7252f2b0c8e02c7d2.jpg?auto=compress&cs=tinysrgb&w=200', discount: '-25%' }
  ];

  const homeCategories = [
    { name: 'Home and outdoor', image: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=150' },
    { name: 'Consumer electronics and gadgets', image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=150' }
  ];

  const services = [
    { title: 'Source from Industry Hubs', desc: 'lorem ipsum', image: 'https://i.pinimg.com/1200x/8c/e7/16/8ce716cf43bcf501e81c44c90565ed71.jpg?auto=compress&cs=tinysrgb&w=200' },
    { title: 'Customize Your Products', desc: 'lorem ipsum', image: 'https://i.pinimg.com/1200x/71/eb/56/71eb56350de9dd7ac151236f0b59b4b1.jpg?auto=compress&cs=tinysrgb&w=200' },
    { title: 'Fast, reliable shipping by ocean or air', desc: 'lorem ipsum', image: 'https://i.pinimg.com/1200x/47/86/86/478686b55ae9bd339a7b1ec6d8cbe93d.jpg?auto=compress&cs=tinysrgb&w=200' },
    { title: 'Product monitoring and inspection', desc: 'lorem ipsum', image: 'https://i.pinimg.com/736x/b9/10/5c/b9105c00081eb037a2ad40f3aaea1cb5.jpg?auto=compress&cs=tinysrgb&w=200' }
  ];

  // Sample Unsplash images for the category products
  const productImages = [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=80&h=80',
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=80&h=80',
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a0a6?auto=format&fit=crop&w=80&h=80',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=80&h=80',
    'https://images.unsplash.com/photo-1502920514310-8bc4f9c81b14?auto=format&fit=crop&w=80&h=80',
    'https://images.unsplash.com/photo-1516321310762-479437144403?auto=format&fit=crop&w=80&h=80',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=80&h=80',
    'https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=80&h=80'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* Categories Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-4">
              <ul className="space-y-3 text-sm">
                <li><Link to="/category/automobiles" className="text-gray-700 hover:text-blue-600">Automobiles</Link></li>
                <li><Link to="/category/clothes" className="text-gray-700 hover:text-blue-600">Clothes and wear</Link></li>
                <li><Link to="/category/home" className="text-gray-700 hover:text-blue-600">Home interiors</Link></li>
                <li><Link to="/category/computer" className="text-gray-700 hover:text-blue-600">Computer and tech</Link></li>
                <li><Link to="/category/tools" className="text-gray-700 hover:text-blue-600">Tools, equipments</Link></li>
                <li><Link to="/category/sports" className="text-gray-700 hover:text-blue-600">Sports and outdoor</Link></li>
                <li><Link to="/category/animal" className="text-gray-700 hover:text-blue-600">Animal and pets</Link></li>
                <li><Link to="/category/machinery" className="text-gray-700 hover:text-blue-600">Machinery tools</Link></li>
                <li><Link to="/category/more" className="text-gray-700 hover:text-blue-600">More category</Link></li>
              </ul>
            </div>
          </div>

          {/* Main Banner */}
          <div className="lg:col-span-2">
  <div className="relative rounded-lg overflow-hidden h-72">
    <img 
      src="\assets\Image\tech\image.png?auto=compress&cs=tinysrgb&w=300" 
      alt="Electronics" 
      className="w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-white p-6">
      <h2 className="text-2xl font-bold mb-2">Latest trending</h2>
      <h3 className="text-xl mb-4">Electronic items</h3>
      <button className="bg-white text-teal-600 px-4 py-2 rounded hover:bg-gray-100 w-32">
        Learn more
      </button>
    </div>
  </div>
</div>

          {/* User Panel */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-blue-600 text-white rounded-lg p-4">
              <div className="text-sm mb-2">Hi, user</div>
              <div className="text-xs mb-3">let's get stated</div>
              <button className="w-full bg-white text-blue-600 py-2 rounded text-sm font-medium hover:bg-gray-100">
                Join now
              </button>
              <button className="w-full mt-2 border border-white text-white py-2 rounded text-sm hover:bg-blue-700">
                Log in
              </button>
            </div>
            <div className="bg-orange-500 text-white rounded-lg p-4">
              <div className="text-sm mb-1">Get US $10 off</div>
              <div className="text-xs mb-3">with a new supplier</div>
            </div>
            <div className="bg-teal-500 text-white rounded-lg p-4">
              <div className="text-sm mb-1">Send quotes with</div>
              <div className="text-xs mb-3">supplier preferences</div>
            </div>
          </div>
        </div>

        {/* Deals Section */}
        <div className="bg-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Deals and offers</h2>
            <div className="flex items-center space-x-4">
              {deals.map((deal, index) => (
                <div key={index} className="text-center">
                  <div className="bg-gray-100 rounded px-3 py-1 font-bold">{deal.label}</div>
                  <div className="text-xs text-gray-600 mt-1">{deal.desc}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categories.map((category, index) => (
              <Link key={index} to={`/category/${category.name.toLowerCase().replace(/ /g, '-')}`} className="text-center group">
                <div className="relative">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-24 object-cover rounded-lg group-hover:scale-105 transition-transform"
                  />
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                    {category.discount}
                  </span>
                </div>
                <div className="text-sm mt-2 font-medium">{category.name}</div>
              </Link>
            ))}
          </div>
        </div>

        {/* Category Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {homeCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg transition-shadow hover:shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-800">{category.name}</h3>
                <Link 
                  to={`/category/${category.name.toLowerCase().replace(/ /g, '-')}`} 
                  className="text-sm font-semibold text-blue-600 px-4 py-2 rounded-full bg-blue-50 hover:bg-blue-100 transition-colors flex items-center"
                >
                  Source now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
              <div className="grid grid-cols-4 gap-4">
                {productImages.map((image, i) => (
                  <div key={i} className="group text-center bg-gradient-to-t from-gray-50 to-white rounded-lg p-3 hover:scale-105 transition-transform duration-300 shadow-sm">
                    <img 
                      src={image}
                      alt={`Product ${i + 1}`}
                      className="w-20 h-20 object-cover rounded-lg mx-auto mb-2 group-hover:shadow-md transition-shadow"
                      onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=80&h=80'; }}
                    />
                    <div className="text-xs text-gray-600">From</div>
                    <div className="text-sm font-semibold text-gray-800">US $10</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Quote Section */}
        <div className="bg-gradient-to-r from-blue-600 to-teal-500 rounded-lg p-8 text-white mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4">An easy way to send requests to all suppliers</h2>
              <p className="text-blue-100 mb-6">Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt.</p>
            </div>
            <div className="bg-white rounded-lg p-6 text-gray-900">
              <h3 className="font-bold mb-4">Send quote to suppliers</h3>
              <input 
                type="text" 
                placeholder="What item you need?"
                className="w-full p-3 border border-gray-300 rounded mb-4"
              />
              <textarea 
                placeholder="Type more details"
                className="w-full p-3 border border-gray-300 rounded mb-4 h-20 resize-none"
              />
              <div className="flex space-x-4 mb-4">
                <input type="text" placeholder="Quantity" className="flex-1 p-3 border border-gray-300 rounded" />
                <select className="flex-1 p-3 border border-gray-300 rounded">
                  <option>Pcs</option>
                </select>
              </div>
              <button className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700">
                Send inquiry
              </button>
            </div>
          </div>
        </div>

        {/* Recommended Items */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-6">Recommended items</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-6">Our extra services</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-32 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-medium mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Suppliers by Region */}
        <div className="bg-white rounded-lg p-6">
          <h2 className="text-xl font-bold mb-6">Suppliers by Region</h2>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {[
              { flag: 'https://flagcdn.com/ae.svg', country: 'Arabic Emirates', domain: 'shopname.ae' },
              { flag: 'https://flagcdn.com/au.svg', country: 'Australia', domain: 'shopname.au' },
              { flag: 'https://flagcdn.com/us.svg', country: 'United States', domain: 'shopname.us' },
              { flag: 'https://flagcdn.com/ru.svg', country: 'Russia', domain: 'shopname.ru' },
              { flag: 'https://flagcdn.com/it.svg', country: 'Italy', domain: 'shopname.it' },
              { flag: 'https://flagcdn.com/cn.svg', country: 'China', domain: 'shopname.cn' },
              { flag: 'https://flagcdn.com/dk.svg', country: 'Denmark', domain: 'shopname.dk' },
              { flag: 'https://flagcdn.com/fr.svg', country: 'France', domain: 'shopname.fr' },
              { flag: 'https://flagcdn.com/gb.svg', country: 'Great Britain', domain: 'shopname.co.uk' }
            ].map((region, index) => (
              <div key={index} className="text-center bg-gray-50 p-3 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2">
                <img src={region.flag} alt={`${region.country} flag`} className="w-6 h-6 object-cover" />
                <div>
                  <div className="text-sm font-medium text-gray-800">{region.country}</div>
                  <div className="text-xs text-gray-500">{region.domain}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;