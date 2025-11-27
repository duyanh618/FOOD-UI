import React from 'react';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './CartSummary.css';

const CartSummary = () => {
  const { getTotalAmount, cartItems } = useCart();
  const navigate = useNavigate();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  const totalAmount = getTotalAmount();
  const shippingFee = totalAmount > 0 ? 15000 : 0; // Example shipping fee
  const finalAmount = totalAmount + shippingFee;

  return (
    <div className="cart-summary">
      <h3>Tổng đơn hàng</h3>
      
      <div className="summary-row">
        <span>Tạm tính:</span>
        <span>{formatPrice(totalAmount)}</span>
      </div>
      
      <div className="summary-row">
        <span>Phí vận chuyển:</span>
        <span>{formatPrice(shippingFee)}</span>
      </div>
      
      <div className="summary-divider"></div>
      
      <div className="summary-row total">
        <span>Tổng cộng:</span>
        <span>{formatPrice(finalAmount)}</span>
      </div>
      
      <button 
        className="checkout-btn"
        onClick={handleCheckout}
        disabled={cartItems.length === 0}
      >
        Tiến hành đặt hàng
      </button>
      
      <p className="shipping-note">
        * Miễn phí vận chuyển cho đơn hàng trên 100.000đ
      </p>
    </div>
  );
};

export default CartSummary;