import React from 'react';
import './Header.css';
import { Link } from 'react-router-dom';
import {
  FaHeart,
  FaShoppingCart,
  FaUser,
  FaSearch,
  FaBars,
  FaPhoneAlt,
  FaEnvelope,
  FaHome,
  FaLaptop,
  FaTv,
  FaMobileAlt,
  FaHeadphones,
  FaClock
} from 'react-icons/fa';

const Header = () => {
  return (
    <header>
      {/* Top contact bar */}
      <div className="header-top">
        <div>
          <FaPhoneAlt style={{ marginRight: '4px' }} /> +91 98765 43210
        </div>
        <div>
          <FaEnvelope style={{ marginRight: '4px' }} /> support@techstore.com
        </div>
        <div>
          <Link to="/login">Login</Link> | <Link to="/help">Help</Link>
        </div>
      </div>

      {/* Main header row */}
      <div className="header-main">
        <div className="header-logo">
          <FaShoppingCart style={{ marginRight: '6px' }} />
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>TechStore</Link>
        </div>

        <div className="header-search">
          <input type="text" placeholder="Search for products, brands..." />
          <button><FaSearch /></button>
        </div>

        <div className="header-icons">
          <div className="header-icon"><FaSearch /></div>
          <Link to="/wishlist" className="header-icon"><FaHeart /> Wishlist</Link>
          <Link to="/cart" className="header-icon"><FaShoppingCart /> Cart</Link>
          <Link to="/account" className="header-icon"><FaUser /> Account</Link>
          <div className="header-icon"><FaBars /></div>
        </div>
      </div>

      {/* Category navigation row */}
      <div className="header-categories">
        <Link to="/" className="header-category"><FaHome /> Home</Link>
        <Link to="/laptops" className="header-category"><FaLaptop /> Laptops</Link>
        <Link to="/television" className="header-category"><FaTv /> Television</Link>
        <Link to="/mobiles" className="header-category"><FaMobileAlt /> Mobiles</Link>
        <Link to="/earphones" className="header-category"><FaHeadphones /> Earphones</Link>
        <Link to="/watches" className="header-category"><FaClock /> Watches</Link>
        <Link to="/computers" className="header-category"><FaLaptop /> Computer Appliances</Link>
      </div>
    </header>
  );
};

export default Header;
