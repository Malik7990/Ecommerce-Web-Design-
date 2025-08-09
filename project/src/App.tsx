import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './contexts/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<ProductListPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/category/:category" element={<ProductListPage />} />
              <Route path="/hot-offers" element={<ProductListPage />} />
              <Route path="/gift-boxes" element={<ProductListPage />} />
              <Route path="/projects" element={<ProductListPage />} />
              <Route path="/menu-item" element={<ProductListPage />} />
              <Route path="/profile" element={<div className="p-8">Profile Page</div>} />
              <Route path="/messages" element={<div className="p-8">Messages Page</div>} />
              <Route path="/orders" element={<div className="p-8">Orders Page</div>} />
              <Route path="/wishlist" element={<div className="p-8">Wishlist Page</div>} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;