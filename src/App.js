import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import Register from './components/Register';
import Login from './components/Login';

import HomePage from './pages/HomePage';
import WatchesPage from './pages/WatchesPage';
import Television from './pages/Television';
import Laptops from './pages/Laptops';
import Mobiles from './pages/Mobiles';
import Earphones from './pages/Earphones';
import ComputerAppliances from './pages/ComputerAppliances';
import CartPage from './pages/CartPage';
import ComparePage from './pages/ComparePage';
import WishlistPage from './pages/WishlistPage';
import ProfilePage from './pages/ProfilePage';
import OrdersPage from './pages/OrdersPage';
import SettingsPage from './pages/SettingsPage';
import HelpPage from './pages/HelpPage';
import ProductDetailPage from './pages/ProductDetailPage';

import { CartCompareProvider } from './context/CartCompareContext';

function App() {
  const handleSearch = (searchTerm) => {
    // Handle search functionality
    console.log('Searching for:', searchTerm);
  };

  return (
    <Router>
      <CartCompareProvider>
        <div className="flex flex-col min-h-screen bg-gray-100 font-inter">
          
          {/* Header - Top of the Page */}
          <Header onSearch={handleSearch} />

          {/* Main Content Area */}
          <main className="flex-grow">
            <Routes>
              {/* Auth Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Home */}
              <Route path="/" element={<HomePage />} />

              {/* Category Pages */}
              <Route path="/laptops" element={<Laptops />} />
              <Route path="/television" element={<Television />} />
              <Route path="/mobiles" element={<Mobiles />} />
              <Route path="/earphones" element={<Earphones />} />
              <Route path="/watches" element={<WatchesPage />} />
              <Route path="/computer-appliances" element={<ComputerAppliances />} />

              {/* Product Detail */}
              <Route path="/product/:id" element={<ProductDetailPage />} />

              {/* Cart & Compare */}
              <Route path="/cart" element={<CartPage />} />
              <Route path="/compare" element={<ComparePage />} />
              <Route path="/wishlist" element={<WishlistPage />} />

              {/* User Account */}
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/settings" element={<SettingsPage />} />

              {/* Help & Support */}
              <Route path="/help" element={<HelpPage />} />

              {/* Legacy Routes for backward compatibility */}
              <Route path="/category/watches" element={<WatchesPage />} />
              <Route path="/category/television" element={<Television />} />
              <Route path="/category/laptops" element={<Laptops />} />
              <Route path="/category/mobiles" element={<Mobiles />} />
              <Route path="/category/earphones" element={<Earphones />} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>

          {/* Footer - Bottom of the Page */}
          <Footer />

        </div>
      </CartCompareProvider>
    </Router>
  );
}

export default App;
