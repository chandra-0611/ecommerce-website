import React, { createContext, useContext, useState } from 'react';

const CartCompareContext = createContext();

export const CartCompareProvider = ({ children }) => {
  // ✅ Load cart from localStorage on first render
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('cartItems');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // ✅ Load compare list from localStorage on first render
  const [compareItems, setCompareItems] = useState(() => {
    const savedCompare = localStorage.getItem('compareItems');
    return savedCompare ? JSON.parse(savedCompare) : [];
  });

  const addToCart = (item) => {
    const exists = cartItems.find((i) => i.id === item.id);
    if (!exists) {
      const updatedCart = [...cartItems, item];
      setCartItems(updatedCart);
      localStorage.setItem('cartItems', JSON.stringify(updatedCart));
    }
  };

  const removeFromCart = (itemId) => {
    const updatedCart = cartItems.filter((item) => item.id !== itemId);
    setCartItems(updatedCart);
    localStorage.setItem('cartItems', JSON.stringify(updatedCart));
  };

  const addToCompare = (item) => {
    const exists = compareItems.find((i) => i.id === item.id);
    if (!exists) {
      const updatedCompare = [...compareItems, item];
      setCompareItems(updatedCompare);
      localStorage.setItem('compareItems', JSON.stringify(updatedCompare));
    }
  };

  const removeFromCompare = (itemId) => {
    const updatedCompare = compareItems.filter((item) => item.id !== itemId);
    setCompareItems(updatedCompare);
    localStorage.setItem('compareItems', JSON.stringify(updatedCompare));
  };

  return (
    <CartCompareContext.Provider
      value={{
        cartItems,
        setCartItems, // ✅ Exposed
        addToCart,
        removeFromCart,
        compareItems,
        setCompareItems, // ✅ Exposed
        addToCompare,
        removeFromCompare,
      }}
    >
      {children}
    </CartCompareContext.Provider>
  );
};

export const useCartCompare = () => useContext(CartCompareContext);
