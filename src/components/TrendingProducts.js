import React from 'react';
import { Link } from 'react-router-dom';
import './TrendingProducts.css';

const TrendingProducts = ({ products }) => {
  const trendingCategories = [
    {
      name: "Gaming",
      icon: "🎮",
      description: "High-performance gaming gear",
      color: "#ff6b6b"
    },
    {
      name: "Smart Home",
      icon: "🏠",
      description: "Automate your living space",
      color: "#4ecdc4"
    },
    {
      name: "Audio",
      icon: "🎵",
      description: "Premium sound experience",
      color: "#45b7d1"
    },
    {
      name: "Fitness",
      icon: "💪",
      description: "Track your wellness journey",
      color: "#96ceb4"
    }
  ];

  return (
    <section className="trending-section">
      <div className="trending-container">
        <h2 className="trending-title">🔥 Trending Now</h2>
        <p className="trending-subtitle">Discover what's hot in tech right now</p>
        
        <div className="trending-grid">
          {trendingCategories.map((category, index) => (
            <div 
              key={index} 
              className="trending-card"
              style={{ '--accent-color': category.color }}
            >
              <div className="trending-icon">{category.icon}</div>
              <h3 className="trending-category-name">{category.name}</h3>
              <p className="trending-description">{category.description}</p>
              <Link to={`/${category.name.toLowerCase().replace(' ', '-')}`} className="trending-link">
                Explore {category.name} →
              </Link>
            </div>
          ))}
        </div>

        <div className="trending-stats">
          <div className="stat-card">
            <div className="stat-number">10K+</div>
            <div className="stat-label">Happy Customers</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">500+</div>
            <div className="stat-label">Products</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Support</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">4.9★</div>
            <div className="stat-label">Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrendingProducts; 