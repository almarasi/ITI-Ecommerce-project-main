import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const userId = user?.id;

  const [cart, setCart] = useState(() => {
    const savedUserStr = localStorage.getItem('ecommerce_user');
    if (savedUserStr) {
      try {
        const savedUser = JSON.parse(savedUserStr);
        if (savedUser?.id) {
          const savedCart = localStorage.getItem(`ecommerce_cart_${savedUser.id}`);
          return savedCart ? JSON.parse(savedCart) : [];
        }
      } catch (e) {}
    }
    return [];
  });

  const [toastMessage, setToastMessage] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const prevUserIdRef = useRef(userId);

  // Sync cart state when logged-in user changes or user logs out
  useEffect(() => {
    if (prevUserIdRef.current !== userId) {
      prevUserIdRef.current = userId;
      if (userId) {
        const savedCart = localStorage.getItem(`ecommerce_cart_${userId}`);
        if (savedCart) {
          try {
            setCart(JSON.parse(savedCart));
          } catch (e) {
            setCart([]);
          }
        } else {
          setCart([]);
        }
      } else {
        // Logged out
        setCart([]);
        setAppliedPromo(null);
      }
    }
  }, [userId]);

  // Persist cart changes to user-specific localStorage key
  useEffect(() => {
    if (userId) {
      localStorage.setItem(`ecommerce_cart_${userId}`, JSON.stringify(cart));
    }
  }, [cart, userId]);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const applyPromoCode = (code) => {
    const cleanCode = code ? code.trim().toUpperCase() : '';
    if (!cleanCode) {
      return { success: false, message: 'Please enter a promo code.' };
    }
    if (cleanCode === 'SAVE10') {
      const promo = { code: 'SAVE10', type: 'fixed', value: 10, label: '$10 Off' };
      setAppliedPromo(promo);
      return { success: true, message: 'Promo code SAVE10 applied successfully!' };
    } else if (cleanCode === 'DISCOUNT20') {
      const promo = { code: 'DISCOUNT20', type: 'percentage', value: 20, label: '20% Off' };
      setAppliedPromo(promo);
      return { success: true, message: 'Promo code DISCOUNT20 applied successfully!' };
    } else {
      return { success: false, message: 'Invalid promo code. Try SAVE10 or DISCOUNT20.' };
    }
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
  };

  const getDiscountAmount = () => {
    if (!appliedPromo) return 0;
    const subtotal = getCartTotal();
    if (subtotal <= 0) return 0;

    if (appliedPromo.type === 'fixed') {
      return Math.min(appliedPromo.value, subtotal);
    } else if (appliedPromo.type === 'percentage') {
      return (subtotal * appliedPromo.value) / 100;
    }
    return 0;
  };

  const addToCart = (product, quantity = 1) => {
    if (!isAuthenticated) {
      showToast('Please log in to add items to your shopping cart!');
      navigate('/login');
      return { success: false, requireAuth: true };
    }

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        return prevCart.map((item, index) =>
          index === existingIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevCart, { product, quantity }];
      }
    });
    showToast(`Added "${product.title.slice(0, 20)}..." to cart!`);
    return { success: true };
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
    showToast('Item removed from cart.');
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromo(null);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
        appliedPromo,
        applyPromoCode,
        removePromoCode,
        getDiscountAmount,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
