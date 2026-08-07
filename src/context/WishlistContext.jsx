import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useAuth } from './AuthContext';
import { useCart } from './CartContext';
import { useNavigate } from 'react-router-dom';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const { showToast } = useCart();
  const navigate = useNavigate();
  const userId = user?.id;

  const [wishlist, setWishlist] = useState(() => {
    const savedUserStr = localStorage.getItem('ecommerce_user');
    if (savedUserStr) {
      try {
        const savedUser = JSON.parse(savedUserStr);
        if (savedUser?.id) {
          const savedWishlist = localStorage.getItem(`ecommerce_wishlist_${savedUser.id}`);
          return savedWishlist ? JSON.parse(savedWishlist) : [];
        }
      } catch (e) {}
    }
    return [];
  });

  const prevUserIdRef = useRef(userId);

  // Sync wishlist state when logged-in user changes or user logs out
  useEffect(() => {
    if (prevUserIdRef.current !== userId) {
      prevUserIdRef.current = userId;
      if (userId) {
        const savedWishlist = localStorage.getItem(`ecommerce_wishlist_${userId}`);
        if (savedWishlist) {
          try {
            setWishlist(JSON.parse(savedWishlist));
          } catch (e) {
            setWishlist([]);
          }
        } else {
          setWishlist([]);
        }
      } else {
        // Logged out
        setWishlist([]);
      }
    }
  }, [userId]);

  // Persist wishlist changes to user-specific localStorage key
  useEffect(() => {
    if (userId) {
      localStorage.setItem(`ecommerce_wishlist_${userId}`, JSON.stringify(wishlist));
    }
  }, [wishlist, userId]);

  const toggleWishlist = (product) => {
    if (!isAuthenticated) {
      if (showToast) showToast('Please log in to save items to your wishlist!');
      navigate('/login');
      return { success: false, requireAuth: true };
    }

    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        if (showToast) showToast('Removed from wishlist.');
        return prev.filter((item) => item.id !== product.id);
      } else {
        if (showToast) showToast('Saved to your wishlist!');
        return [...prev, product];
      }
    });
    return { success: true };
  };

  const isInWishlist = (productId) => {
    if (!isAuthenticated) return false;
    return wishlist.some((item) => item.id === productId);
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
