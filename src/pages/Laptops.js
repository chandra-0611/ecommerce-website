// src/pages/Laptops.js
import React, { useEffect, useState } from 'react';
import { useCartCompare } from '../context/CartCompareContext';
import { Link } from 'react-router-dom';
import './Laptops.css'; // Import the external CSS file

const Laptops = () => {
  const [products, setProducts] = useState([]);
  const { addToCart, addToCompare } = useCartCompare();

  useEffect(() => {
    fetch('http://localhost:5000/products?category=Laptops')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error('Error fetching laptops:', error));
  }, []);

  return (
    <div className="laptops-page">
      <h2 className="laptops-heading">Laptops</h2>

      <div className="laptops-grid">
        {products.map((product) => (
          <div key={product.id} className="laptops-card">
            <div className="laptops-image-wrapper">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="laptops-image"
              />
            </div>

            <div className="laptops-details">
              <h3 className="laptops-title">{product.name}</h3>
              <p className="laptops-description">{product.description}</p>
              <p className="laptops-price">₹{product.price}</p>

              <div className="laptops-buttons">
                <button onClick={() => addToCart(product)} className="btn cart-btn">
                  Add to Cart
                </button>
                <button onClick={() => addToCompare(product)} className="btn compare-btn">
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

export default Laptops;
