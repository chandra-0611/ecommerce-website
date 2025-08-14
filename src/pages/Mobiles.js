// src/pages/Mobiles.js
import React, { useEffect, useState } from 'react';
import { useCartCompare } from '../context/CartCompareContext';
import { Link } from 'react-router-dom';
import './Mobiles.css'; // Import the external CSS file

const Mobiles = () => {
  const [mobiles, setMobiles] = useState([]);
  const { addToCart, addToCompare } = useCartCompare();

  useEffect(() => {
    fetch('http://localhost:5000/products?category=Mobiles')
      .then((res) => res.json())
      .then((data) => setMobiles(data))
      .catch((err) => console.error('Error fetching mobiles:', err));
  }, []);

  return (
    <div className="mobiles-page">
      <h2 className="mobiles-heading">Mobiles</h2>

      <div className="mobiles-grid">
        {mobiles.map((product) => (
          <div key={product.id} className="mobiles-card">
            <div className="mobiles-image-wrapper">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="mobiles-image"
              />
            </div>

            <div className="mobiles-details">
              <h3 className="mobiles-title">{product.name}</h3>
              <p className="mobiles-description">{product.description}</p>
              <p className="mobiles-price">₹{product.price}</p>

              <div className="mobiles-buttons">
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

export default Mobiles;
