import React from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import CartItem from './CartItem';
import CartSummary from './CartSummary';
import Loading from '../common/Loading';
import { useNavigate } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  const { cartItems, loading, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <div className="cart-container">
        <div className="auth-required">
          <h2>Vui lòng đăng nhập để xem giỏ hàng</h2>
          <button 
            className="login-redirect-btn"
            onClick={() => navigate('/login')}
          >
            Đăng nhập ngay
          </button>
        </div>
      </div>
    );
  }

  if (loading) return <Loading />;

  return (
    <div className="cart-container">
      <h2 className="cart-title">Giỏ hàng của bạn</h2>
      
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Giỏ hàng của bạn đang trống</p>
          <button 
            className="continue-shopping-btn"
            onClick={() => navigate('/menu')}
          >
            Tiếp tục mua sắm
          </button>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            <div className="cart-header">
              <span>Sản phẩm</span>
              <span>Số lượng</span>
              <span>Thành tiền</span>
              <span>Thao tác</span>
            </div>
            
            {cartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
            
            <div className="cart-actions">
              <button 
                className="clear-cart-btn"
                onClick={clearCart}
              >
                🗑️ Xóa toàn bộ giỏ hàng
              </button>
            </div>
          </div>
          
          <CartSummary />
        </div>
      )}
    </div>
  );
};

export default Cart;