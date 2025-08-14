import React, { createContext, useContext, useState, useEffect } from 'react';

const CartCompareContext = createContext();

export const CartCompareProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [compareItems, setCompareItems] = useState([]);

  // Load cart items from localStorage on component mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cartItems');
    const savedCompare = localStorage.getItem('compareItems');
    
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
    
    if (savedCompare) {
      setCompareItems(JSON.parse(savedCompare));
    }
  }, []);

  // Save cart items to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  // Save compare items to localStorage whenever compare changes
  useEffect(() => {
    localStorage.setItem('compareItems', JSON.stringify(compareItems));
  }, [compareItems]);

  const addToCart = (item) => {
    setCartItems((prev) => {
      const existingItem = prev.find((p) => p.id === item.id);
      if (existingItem) {
        // If item exists, increase quantity
        return prev.map((p) =>
          p.id === item.id
            ? { ...p, quantity: (p.quantity || 1) + 1 }
            : p
        );
      } else {
        // If item doesn't exist, add with quantity 1
        return [...prev, { ...item, quantity: 1 }];
      }
    });
  };

  const addToCompare = (item) => {
    setCompareItems((prev) => {
      const exists = prev.find((p) => p.id === item.id);
      return exists ? prev : [...prev, item];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const removeFromCompare = (id) => {
    setCompareItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const clearCompare = () => {
    setCompareItems([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + (parseFloat(item.price) * (item.quantity || 1));
    }, 0);
  };

  const getCartItemCount = () => {
    return cartItems.reduce((count, item) => {
      return count + (item.quantity || 1);
    }, 0);
  };

  return (
    <CartCompareContext.Provider
      value={{
        cartItems,
        compareItems,
        addToCart,
        addToCompare,
        removeFromCart,
        removeFromCompare,
        updateQuantity,
        clearCart,
        clearCompare,
        getCartTotal,
        getCartItemCount,
      }}
    >
      {children}
    </CartCompareContext.Provider>
  );
};

export const useCartCompare = () => useContext(CartCompareContext);
