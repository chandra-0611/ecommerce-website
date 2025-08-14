import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useCartCompare } from '../context/CartCompareContext';
import { Link } from 'react-router-dom';
import './ComputerAppliances.css';

const ComputerAppliances = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, addToCompare } = useCartCompare();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:5000/products?category=Computer Appliances');
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const renderProductCard = (product) => (
    <div key={product.id} className="product-card">
      <div className="product-image-container">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="product-image"
        />
      </div>
      <div className="product-info">
        <div>
          <h3 className="product-title">{product.name}</h3>
          <p className="product-description">{product.description}</p>
        </div>
        <span className="product-price">₹{product.price}</span>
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

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading computer appliances...</p>
      </div>
    );
  }

  return (
    <div className="category-page">
      <div className="container">
        <div className="category-header">
          <h1>🖥️ Computer Appliances</h1>
          <p>Enhance your computing experience with premium accessories and peripherals</p>
        </div>

        {products.length === 0 ? (
          <div className="no-products">
            <h2>No products found</h2>
            <p>Check back later for new computer appliances!</p>
            <Link to="/" className="back-home-btn">Back to Home</Link>
          </div>
        ) : (
          <div className="products-grid">
            {products.map(renderProductCard)}
          </div>
        )}
      </div>
    </div>
  );
};

export default ComputerAppliances;
