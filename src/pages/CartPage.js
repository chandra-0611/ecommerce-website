import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag, CreditCard, Truck, Shield } from 'lucide-react';
import { useCartCompare } from '../context/CartCompareContext';
import './CartPage.css';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity } = useCartCompare();
  const [quantities, setQuantities] = useState({});
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India'
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  
  const navigate = useNavigate();

  useEffect(() => {
    // Initialize quantities from cart items
    const initialQuantities = {};
    cartItems.forEach(item => {
      initialQuantities[item.id] = quantities[item.id] || 1;
    });
    setQuantities(initialQuantities);
  }, [cartItems]);

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    setQuantities(prev => ({
      ...prev,
      [itemId]: newQuantity
    }));
    
    updateQuantity(itemId, newQuantity);
  };

  const handleRemoveItem = (itemId) => {
    removeFromCart(itemId);
    setQuantities(prev => {
      const newQuantities = { ...prev };
      delete newQuantities[itemId];
      return newQuantities;
    });
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((sum, item) => {
      const quantity = quantities[item.id] || 1;
      return sum + (parseFloat(item.price) * quantity);
    }, 0);
  };

  const calculateShipping = () => {
    const subtotal = calculateSubtotal();
    return subtotal > 1000 ? 0 : 100; // Free shipping over ₹1000
  };

  const calculateTax = () => {
    const subtotal = calculateSubtotal();
    return subtotal * 0.18; // 18% GST
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateShipping() + calculateTax();
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    setIsCheckingOut(true);
    setCurrentStep(1);
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setCurrentStep(2);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setCurrentStep(3);
    
    // Simulate order processing
    setTimeout(() => {
      // Clear cart
      cartItems.forEach(item => removeFromCart(item.id));
      setQuantities({});
      setIsCheckingOut(false);
      setCurrentStep(1);
      
      // Show success message
      alert('Order placed successfully! Thank you for shopping with TechStore!');
      navigate('/');
    }, 2000);
  };

  const renderCartItems = () => (
    <div className="cart-items">
      {cartItems.map((item) => (
        <div key={item.id} className="cart-item">
          <div className="item-image">
            <img src={item.imageUrl} alt={item.name} />
          </div>
          <div className="item-details">
            <h3 className="item-name">{item.name}</h3>
            <p className="item-description">{item.description}</p>
            <div className="item-category">{item.category}</div>
          </div>
          <div className="item-quantity">
            <button 
              onClick={() => handleQuantityChange(item.id, (quantities[item.id] || 1) - 1)}
              className="quantity-btn"
            >
              <Minus size={16} />
            </button>
            <span className="quantity-value">{quantities[item.id] || 1}</span>
            <button 
              onClick={() => handleQuantityChange(item.id, (quantities[item.id] || 1) + 1)}
              className="quantity-btn"
            >
              <Plus size={16} />
            </button>
          </div>
          <div className="item-price">
            <span className="price">₹{(parseFloat(item.price) * (quantities[item.id] || 1)).toFixed(2)}</span>
            <span className="unit-price">₹{item.price} each</span>
          </div>
          <button 
            onClick={() => handleRemoveItem(item.id)}
            className="remove-btn"
          >
            <Trash2 size={20} />
          </button>
        </div>
      ))}
    </div>
  );

  const renderOrderSummary = () => (
    <div className="order-summary">
      <h3>Order Summary</h3>
      <div className="summary-item">
        <span>Subtotal ({cartItems.length} items)</span>
        <span>₹{calculateSubtotal().toFixed(2)}</span>
      </div>
      <div className="summary-item">
        <span>Shipping</span>
        <span>{calculateShipping() === 0 ? 'Free' : `₹${calculateShipping().toFixed(2)}`}</span>
      </div>
      <div className="summary-item">
        <span>Tax (GST 18%)</span>
        <span>₹{calculateTax().toFixed(2)}</span>
      </div>
      <div className="summary-total">
        <span>Total</span>
        <span>₹{calculateTotal().toFixed(2)}</span>
      </div>
      
      {calculateShipping() > 0 && (
        <div className="free-shipping-notice">
          <Truck size={16} />
          Add ₹{(1000 - calculateSubtotal()).toFixed(2)} more for free shipping!
        </div>
      )}
      
      <button 
        onClick={handleCheckout}
        className="checkout-btn"
        disabled={cartItems.length === 0}
      >
        <CreditCard size={20} />
        Proceed to Checkout
      </button>
    </div>
  );

  const renderShippingForm = () => (
    <div className="checkout-form">
      <h3>Shipping Information</h3>
      <form onSubmit={handleShippingSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={shippingInfo.fullName}
              onChange={(e) => setShippingInfo(prev => ({ ...prev, fullName: e.target.value }))}
              required
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={shippingInfo.email}
              onChange={(e) => setShippingInfo(prev => ({ ...prev, email: e.target.value }))}
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              value={shippingInfo.phone}
              onChange={(e) => setShippingInfo(prev => ({ ...prev, phone: e.target.value }))}
              required
            />
          </div>
          <div className="form-group">
            <label>Country</label>
            <select
              value={shippingInfo.country}
              onChange={(e) => setShippingInfo(prev => ({ ...prev, country: e.target.value }))}
            >
              <option value="India">India</option>
              <option value="USA">USA</option>
              <option value="UK">UK</option>
              <option value="Canada">Canada</option>
            </select>
          </div>
        </div>
        <div className="form-group">
          <label>Address</label>
          <textarea
            value={shippingInfo.address}
            onChange={(e) => setShippingInfo(prev => ({ ...prev, address: e.target.value }))}
            required
            rows="3"
          />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              value={shippingInfo.city}
              onChange={(e) => setShippingInfo(prev => ({ ...prev, city: e.target.value }))}
              required
            />
          </div>
          <div className="form-group">
            <label>State</label>
            <input
              type="text"
              value={shippingInfo.state}
              onChange={(e) => setShippingInfo(prev => ({ ...prev, state: e.target.value }))}
              required
            />
          </div>
          <div className="form-group">
            <label>ZIP Code</label>
            <input
              type="text"
              value={shippingInfo.zipCode}
              onChange={(e) => setShippingInfo(prev => ({ ...prev, zipCode: e.target.value }))}
              required
            />
          </div>
        </div>
        <div className="form-actions">
          <button type="button" onClick={() => setIsCheckingOut(false)} className="back-btn">
            <ArrowLeft size={16} />
            Back to Cart
          </button>
          <button type="submit" className="next-btn">
            Continue to Payment
          </button>
        </div>
      </form>
    </div>
  );

  const renderPaymentForm = () => (
    <div className="checkout-form">
      <h3>Payment Method</h3>
      <div className="payment-methods">
        <label className="payment-method">
          <input
            type="radio"
            name="payment"
            value="card"
            checked={paymentMethod === 'card'}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <div className="payment-option">
            <CreditCard size={20} />
            <span>Credit/Debit Card</span>
          </div>
        </label>
        <label className="payment-method">
          <input
            type="radio"
            name="payment"
            value="upi"
            checked={paymentMethod === 'upi'}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <div className="payment-option">
            <Shield size={20} />
            <span>UPI</span>
          </div>
        </label>
        <label className="payment-method">
          <input
            type="radio"
            name="payment"
            value="cod"
            checked={paymentMethod === 'cod'}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <div className="payment-option">
            <Truck size={20} />
            <span>Cash on Delivery</span>
          </div>
        </label>
      </div>
      
      {paymentMethod === 'card' && (
        <div className="card-form">
          <div className="form-group">
            <label>Card Number</label>
            <input type="text" placeholder="1234 5678 9012 3456" required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Expiry Date</label>
              <input type="text" placeholder="MM/YY" required />
            </div>
            <div className="form-group">
              <label>CVV</label>
              <input type="text" placeholder="123" required />
            </div>
          </div>
          <div className="form-group">
            <label>Cardholder Name</label>
            <input type="text" placeholder="John Doe" required />
          </div>
        </div>
      )}
      
      {paymentMethod === 'upi' && (
        <div className="form-group">
          <label>UPI ID</label>
          <input type="text" placeholder="username@upi" required />
        </div>
      )}
      
      <div className="order-summary-checkout">
        <h4>Order Summary</h4>
        <div className="summary-item">
          <span>Subtotal</span>
          <span>₹{calculateSubtotal().toFixed(2)}</span>
        </div>
        <div className="summary-item">
          <span>Shipping</span>
          <span>{calculateShipping() === 0 ? 'Free' : `₹${calculateShipping().toFixed(2)}`}</span>
        </div>
        <div className="summary-item">
          <span>Tax</span>
          <span>₹{calculateTax().toFixed(2)}</span>
        </div>
        <div className="summary-total">
          <span>Total</span>
          <span>₹{calculateTotal().toFixed(2)}</span>
        </div>
      </div>
      
      <div className="form-actions">
        <button type="button" onClick={() => setCurrentStep(1)} className="back-btn">
          <ArrowLeft size={16} />
          Back to Shipping
        </button>
        <button onClick={handlePaymentSubmit} className="place-order-btn">
          Place Order
        </button>
      </div>
    </div>
  );

  const renderOrderConfirmation = () => (
    <div className="order-confirmation">
      <div className="confirmation-icon">✅</div>
      <h3>Processing Your Order</h3>
      <p>Please wait while we process your payment and confirm your order...</p>
      <div className="loading-spinner"></div>
    </div>
  );

  if (isCheckingOut) {
    return (
      <div className="cart-page checkout-mode">
        <div className="container">
          <div className="checkout-header">
            <button onClick={() => setIsCheckingOut(false)} className="back-btn">
              <ArrowLeft size={20} />
              Back to Cart
            </button>
            <div className="checkout-steps">
              <div className={`step ${currentStep >= 1 ? 'active' : ''}`}>1. Shipping</div>
              <div className={`step ${currentStep >= 2 ? 'active' : ''}`}>2. Payment</div>
              <div className={`step ${currentStep >= 3 ? 'active' : ''}`}>3. Confirmation</div>
            </div>
          </div>
          
          {currentStep === 1 && renderShippingForm()}
          {currentStep === 2 && renderPaymentForm()}
          {currentStep === 3 && renderOrderConfirmation()}
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <Link to="/" className="back-link">
            <ArrowLeft size={20} />
            Continue Shopping
          </Link>
          <h1>Shopping Cart</h1>
          <div className="cart-count">
            <ShoppingBag size={20} />
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any items to your cart yet.</p>
            <Link to="/" className="shop-now-btn">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-main">
              {renderCartItems()}
            </div>
            <div className="cart-sidebar">
              {renderOrderSummary()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
