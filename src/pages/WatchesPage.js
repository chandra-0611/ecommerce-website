import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useCartCompare } from '../context/CartCompareContext';
import { Link } from 'react-router-dom';
import './Watches.css';

const Watches = () => {
  const [products, setProducts] = useState([]);
  const { addToCart, addToCompare } = useCartCompare();

  useEffect(() => {
    axios.get('http://localhost:5000/products?category=Watches')
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="watches-page">
      <h2 className="watches-heading">Watches</h2>

      <div className="watches-grid">
        {products.map((product) => (
          <div key={product.id} className="watches-card flex-row">
            <img src={product.imageUrl} alt={product.name} className="watches-image" />
            <div className="watches-details">
              <h3 className="watches-title">{product.name}</h3>
              <p className="watches-description">{product.description}</p>
              <span className="watches-price">${product.price}</span>
              <div className="watches-buttons">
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

export default Watches;
