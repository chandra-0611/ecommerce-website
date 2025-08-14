import React from 'react';

const HeroSection = () => (
  <div className="hero-section-fallback">
    <div className="hero-content">
      <div className="hero-text">
        <h1 className="hero-title">
          Welcome to TechStore
        </h1>
        <p className="hero-subtitle">
          Your one-stop destination for all things technology. Discover amazing deals on the latest gadgets and electronics.
        </p>
        <div className="hero-buttons">
          <a href="#products" className="hero-btn primary">
            Shop Now
          </a>
          <a href="#categories" className="hero-btn secondary">
            Browse Categories
          </a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-image-placeholder">
          <div className="tech-icons">
            <span className="tech-icon">💻</span>
            <span className="tech-icon">📱</span>
            <span className="tech-icon">🎧</span>
            <span className="tech-icon">⌚</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default HeroSection;
