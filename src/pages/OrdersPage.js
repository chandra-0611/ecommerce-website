import React from 'react';
import { Link } from 'react-router-dom';
import { Package, ArrowLeft } from 'lucide-react';
import './OrdersPage.css';

const OrdersPage = () => {
  return (
    <div className="orders-page">
      <div className="container">
        <div className="orders-header">
          <Link to="/" className="back-link">
            <ArrowLeft size={20} />
            Back to Home
          </Link>
          <h1>My Orders</h1>
        </div>
        
        <div className="orders-content">
          <div className="no-orders">
            <Package size={60} />
            <h2>No orders yet</h2>
            <p>Start shopping to see your order history here!</p>
            <Link to="/" className="shop-now-btn">Start Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrdersPage; 