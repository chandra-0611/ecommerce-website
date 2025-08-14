import React, { useEffect, useState } from 'react';
import { useCartCompare } from '../context/CartCompareContext';
import { Link } from 'react-router-dom';
import './Earphones.css';

const Earphones = () => {
  const [earphones, setEarphones] = useState([]);
  const { addToCart, addToCompare } = useCartCompare();

  useEffect(() => {
    fetch('http://localhost:5000/products?category=Earphones')
      .then((res) => res.json())
      .then((data) => setEarphones(data))
      .catch((err) => console.error('Error fetching earphones:', err));
  }, []);

  return (
    <div className="earphones-page">
      <h2 className="earphones-heading">Earphones</h2>

      <div className="earphones-list">
        {earphones.map((product) => (
          <div key={product.id} className="earphones-card">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="earphones-image"
            />

            <div className="earphones-details">
              <div>
                <h3 className="earphones-title">{product.name}</h3>
                <p className="earphones-description">{product.description}</p>
                <p className="earphones-price">₹{product.price}</p>
              </div>

              <div className="earphones-buttons">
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

export default Earphones;
