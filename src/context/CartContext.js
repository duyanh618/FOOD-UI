import React, { createContext, useState, useContext, useEffect } from 'react';
import { cartService } from '../service/cartService';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  const loadCart = async () => {
    if (!isAuthenticated) {
      setCart(null);
      setCartItems([]);
      return;
    }

    try {
      setLoading(true);
      const cartData = await cartService.getCart();
      setCart(cartData);
      setCartItems(cartData.items || []);
    } catch (error) {
      console.error('Error loading cart:', error);
      setCart(null);
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, [isAuthenticated]);

  const addToCart = async (productId, quantity = 1) => {
    if (!isAuthenticated) {
      return { success: false, message: 'Vui lòng đăng nhập' };
    }

    try {
      const updatedCart = await cartService.addToCart(productId, quantity);
      setCart(updatedCart);
      setCartItems(updatedCart.items || []);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Thêm vào giỏ hàng thất bại' 
      };
    }
  };

  const updateCartItem = async (cartItemId, quantity) => {
    try {
      const updatedCart = await cartService.updateCartItem(cartItemId, quantity);
      setCart(updatedCart);
      setCartItems(updatedCart.items || []);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Cập nhật giỏ hàng thất bại' 
      };
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      const updatedCart = await cartService.removeFromCart(cartItemId);
      setCart(updatedCart);
      setCartItems(updatedCart.items || []);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Xóa sản phẩm thất bại' 
      };
    }
  };

  const clearCart = async () => {
    try {
      const updatedCart = await cartService.clearCart();
      setCart(updatedCart);
      setCartItems([]);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Xóa giỏ hàng thất bại' 
      };
    }
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalAmount = () => {
    return cartItems.reduce((total, item) => total + item.subtotal, 0);
  };

  const value = {
    cart,
    cartItems,
    loading,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    loadCart,
    getTotalItems,
    getTotalAmount
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};