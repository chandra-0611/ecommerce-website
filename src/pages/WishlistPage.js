import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ShoppingCart, ArrowLeft, Share2 } from 'lucide-react';
import { useCartCompare } from '../context/CartCompareContext';
import './WishlistPage.css';

const WishlistPage = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const { addToCart } = useCartCompare();

  useEffect(() => {
    // Load wishlist from localStorage
    const savedWishlist = localStorage.getItem('wishlistItems');
    if (savedWishlist) {
      setWishlistItems(JSON.parse(savedWishlist));
    }
  }, []);

  const removeFromWishlist = (id) => {
    const updatedWishlist = wishlistItems.filter(item => item.id !== id);
    setWishlistItems(updatedWishlist);
    localStorage.setItem('wishlistItems', JSON.stringify(updatedWishlist));
  };

  const moveToCart = (item) => {
    addToCart(item);
    removeFromWishlist(item.id);
  };

  const shareWishlist = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My TechStore Wishlist',
        text: 'Check out my wishlist on TechStore!',
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Wishlist link copied to clipboard!');
    }
  };

  const clearWishlist = () => {
    if (window.confirm('Are you sure you want to clear your wishlist?')) {
      setWishlistItems([]);
      localStorage.removeItem('wishlistItems');
    }
  };

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="wishlist-header">
          <Link to="/" className="back-link">
            <ArrowLeft size={20} />
            Back to Home
          </Link>
          <h1>My Wishlist</h1>
          <div className="wishlist-actions">
            <button onClick={shareWishlist} className="share-btn">
              <Share2 size={20} />
              Share
            </button>
            {wishlistItems.length > 0 && (
              <button onClick={clearWishlist} className="clear-btn">
                Clear All
              </button>
            )}
          </div>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="empty-wishlist">
            <div className="empty-icon">💝</div>
            <h2>Your wishlist is empty</h2>
            <p>Start adding products you love to your wishlist!</p>
            <Link to="/" className="browse-btn">
              Browse Products
            </Link>
          </div>
        ) : (
          <>
            <div className="wishlist-stats">
              <span>{wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} in your wishlist</span>
            </div>
            
            <div className="wishlist-grid">
              {wishlistItems.map((item) => (
                <div key={item.id} className="wishlist-item">
                  <div className="item-image">
                    <img src={item.imageUrl} alt={item.name} />
                    <div className="item-overlay">
                      <button 
                        onClick={() => moveToCart(item)}
                        className="cart-btn"
                        title="Add to Cart"
                      >
                        <ShoppingCart size={20} />
                      </button>
                      <button 
                        onClick={() => removeFromWishlist(item.id)}
                        className="remove-btn"
                        title="Remove from Wishlist"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="item-details">
                    <h3 className="item-name">{item.name}</h3>
                    <p className="item-description">{item.description}</p>
                    <div className="item-category">{item.category}</div>
                    <div className="item-price">₹{item.price}</div>
                    
                    <div className="item-actions">
                      <button 
                        onClick={() => moveToCart(item)}
                        className="add-to-cart-btn"
                      >
                        <ShoppingCart size={16} />
                        Add to Cart
                      </button>
                      <Link 
                        to={`/product/${item.id}`}
                        className="view-details-btn"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default WishlistPage; 