import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useCartCompare } from '../context/CartCompareContext';
import { Link } from 'react-router-dom';
import HeroSection from './HeroSection';
import SearchBar from '../components/SearchBar';
import TrendingProducts from '../components/TrendingProducts';
import './HomePage.css';

const HomePage = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [dealsProducts, setDealsProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentBanner, setCurrentBanner] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const { addToCart, addToCompare } = useCartCompare();

  // Banner data for hero section
  const banners = [
    {
      id: 1,
      title: "Latest Tech Gadgets",
      subtitle: "Discover the newest innovations in technology",
      image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      cta: "Shop Now",
      link: "#products"
    },
    {
      id: 2,
      title: "Smart Home Solutions",
      subtitle: "Transform your home with cutting-edge smart devices",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
      cta: "Explore",
      link: "#smart-home"
    },
    {
      id: 3,
      title: "Gaming & Entertainment",
      subtitle: "Level up your gaming experience with premium gear",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80",
      cta: "Game On",
      link: "#gaming"
    }
  ];

  // Category data
  const categories = [
    { name: "Laptops", icon: "💻", count: 0, link: "/laptops" },
    { name: "Television", icon: "📺", count: 0, link: "/television" },
    { name: "Mobiles", icon: "📱", count: 0, link: "/mobiles" },
    { name: "Earphones", icon: "🎧", count: 0, link: "/earphones" },
    { name: "Computer Appliances", icon: "🖥️", count: 0, link: "/computer-appliances" },
    { name: "Watches", icon: "⌚", count: 0, link: "/watches" }
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:5000/products');
        const products = response.data;
        setAllProducts(products);
        
        // Set featured products (first 6 products)
        setFeaturedProducts(products.slice(0, 6));
        setFilteredProducts(products);
        
        // Set deals products (random selection with discount simulation)
        const deals = products.slice(0, 4).map(product => ({
          ...product,
          originalPrice: product.price * 1.2,
          discount: 20
        }));
        setDealsProducts(deals);
        
        // Update category counts
        const updatedCategories = categories.map(cat => ({
          ...cat,
          count: products.filter(p => p.category === cat.name).length
        }));
        
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Auto-rotate banner
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for subscribing with: ${newsletterEmail}`);
    setNewsletterEmail('');
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    if (term.trim() === '') {
      setFilteredProducts(allProducts);
    } else {
      const filtered = allProducts.filter(product =>
        product.name.toLowerCase().includes(term.toLowerCase()) ||
        product.description.toLowerCase().includes(term.toLowerCase()) ||
        product.category.toLowerCase().includes(term.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  };

  const handleCategoryFilter = (category) => {
    if (category === 'all') {
      setFilteredProducts(allProducts);
    } else {
      const filtered = allProducts.filter(product => product.category === category);
      setFilteredProducts(filtered);
    }
  };

  const renderProductCard = (product, showDiscount = false) => (
    <div key={product.id} className="product-card">
      <div className="product-image-container">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="product-image"
        />
        {showDiscount && product.discount && (
          <div className="discount-badge">
            -{product.discount}%
          </div>
        )}
      </div>
      <div className="product-info">
        <div>
          <h3 className="product-title">{product.name}</h3>
          <p className="product-description">{product.description}</p>
        </div>
        <div className="price-container">
          {showDiscount && product.originalPrice && (
            <span className="original-price">₹{product.originalPrice.toFixed(2)}</span>
          )}
          <span className="product-price">₹{product.price}</span>
        </div>
        <div className="product-buttons">
          <button onClick={() => addToCart(product)} className="btn cart-btn">
            Add to Cart
          </button>
          <Link to={`/product/${product.id}`} className="btn view-btn">
            View Details
          </Link>
          <button
            onClick={() => addToCompare(product)}
            className="btn compare-btn"
          >
            Compare
          </button>
        </div>
      </div>
    </div>
  );

  const renderCategoryCard = (category) => (
    <Link key={category.name} to={category.link} className="category-card">
      <div className="category-icon">{category.icon}</div>
      <h3 className="category-name">{category.name}</h3>
      <p className="category-count">{category.count} Products</p>
    </Link>
  );

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading amazing products...</p>
      </div>
    );
  }

  return (
    <div className="home-container">
      {/* Dynamic Hero Section */}
      <section className="hero-section">
        <div className="hero-banner">
          <div className="banner-content">
            <h1 className="banner-title">{banners[currentBanner].title}</h1>
            <p className="banner-subtitle">{banners[currentBanner].subtitle}</p>
            <a href={banners[currentBanner].link} className="banner-cta">
              {banners[currentBanner].cta}
            </a>
          </div>
          <div className="banner-image">
            <img src={banners[currentBanner].image} alt={banners[currentBanner].title} />
          </div>
        </div>
        <div className="banner-dots">
          {banners.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentBanner ? 'active' : ''}`}
              onClick={() => setCurrentBanner(index)}
            />
          ))}
        </div>
      </section>

      {/* Quick Stats */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-number">{allProducts.length}</div>
            <div className="stat-label">Total Products</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{categories.length}</div>
            <div className="stat-label">Categories</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Support</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">Free</div>
            <div className="stat-label">Shipping</div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <SearchBar onSearch={handleSearch} onCategoryFilter={handleCategoryFilter} />

      {/* Categories Section */}
      <section className="categories-section">
        <h2 className="section-heading">Shop by Category</h2>
        <div className="categories-grid">
          {categories.map(renderCategoryCard)}
        </div>
      </section>

      {/* Search Results */}
      {searchTerm && (
        <section className="search-results-section">
          <h2 className="section-heading">Search Results for "{searchTerm}"</h2>
          <div className="products-carousel">
            {filteredProducts.map(renderProductCard)}
          </div>
        </section>
      )}

      {/* Trending Products */}
      <TrendingProducts products={allProducts} />

      {/* Featured Products */}
      <section className="featured-section">
        <h2 className="section-heading">Featured Products</h2>
        <div className="products-carousel">
          {featuredProducts.map(renderProductCard)}
        </div>
      </section>

      {/* Deals Section */}
      <section className="deals-section">
        <h2 className="section-heading">🔥 Hot Deals</h2>
        <div className="deals-grid">
          {dealsProducts.map(product => renderProductCard(product, true))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="newsletter-content">
          <h2>Stay Updated</h2>
          <p>Get the latest deals and product updates delivered to your inbox!</p>
          <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email address"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              required
              className="newsletter-input"
            />
            <button type="submit" className="newsletter-btn">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
