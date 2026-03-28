import React, { createContext, useContext, useReducer, useEffect, useState } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItemIndex = state.findIndex(item => item.id === action.payload.id);
      if (existingItemIndex >= 0) {
        const newState = [...state];
        newState[existingItemIndex].qty += action.payload.qty || 1;
        return newState;
      }
      return [...state, { ...action.payload, qty: action.payload.qty || 1 }];
    }
    case 'REMOVE_ITEM':
      return state.filter(item => item.id !== action.payload);
    case 'UPDATE_QTY': {
      return state.map(item => 
        item.id === action.payload.id 
          ? { ...item, qty: action.payload.qty }
          : item
      );
    }
    case 'CLEAR_CART':
      return [];
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, dispatch] = useReducer(cartReducer, [], () => {
    try {
      const localData = localStorage.getItem('voidwear_cart');
      return localData ? JSON.parse(localData) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('voidwear_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    dispatch({ type: 'ADD_ITEM', payload: product });
    setIsCartOpen(true);
  };
  const removeFromCart = (id) => dispatch({ type: 'REMOVE_ITEM', payload: id });
  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    dispatch({ type: 'UPDATE_QTY', payload: { id, qty } });
  };
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });
  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);

  return (
    <CartContext.Provider value={{ 
      cartItems, 
      cartCount, 
      cartTotal, 
      isCartOpen,
      addToCart, 
      removeFromCart, 
      updateQty, 
      clearCart,
      openCart,
      closeCart
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
