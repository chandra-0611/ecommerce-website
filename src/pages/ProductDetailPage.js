import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import './ProductDetailPage.css';

const ProductDetailPage = () => {
  return (
    <div className="product-detail-page">
      <div className="container">
        <div className="product-detail-header">
          <Link to="/" className="back-link">
            <ArrowLeft size={20} />
            Back to Home
          </Link>
          <h1>Product Details</h1>
        </div>
        
        <div className="product-detail-content">
          <div className="product-detail-card">
            <h2>Product Detail Page Coming Soon</h2>
            <p>We're working on bringing you detailed product information, reviews, and more!</p>
            <Link to="/" className="browse-btn">Browse Products</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage; 