// src/pages/Television.js
import React, { useEffect, useState } from 'react';
import { useCartCompare } from '../context/CartCompareContext';
import { Link } from 'react-router-dom';
import './Television.css';

const Television = () => {
  const [products, setProducts] = useState([]);
  const { addToCart, addToCompare } = useCartCompare();

  useEffect(() => {
    fetch('http://localhost:5000/products?category=Television')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error('Error fetching televisions:', error));
  }, []);

  return (
    <div className="television-page">
      <h2 className="television-heading">Television</h2>

      <div className="television-grid">
        {products.map((product) => (
          <div key={product.id} className="television-card">
            {/* Image on the left */}
            <div className="television-image-wrapper">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="television-image"
              />
            </div>

            {/* Details on the right */}
            <div className="television-details">
              <h3 className="television-title">{product.name}</h3>
              <p className="television-description">{product.description}</p>
              <p className="television-price">₹{product.price}</p>

              <div className="television-buttons">
                <button
                  onClick={() => addToCart(product)}
                  className="btn cart-btn"
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => addToCompare(product)}
                  className="btn compare-btn"
                >
                  Add to Compare
                </button>
                <Link to={`/product/${product.id}`} className="btn view-btn">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Television;
