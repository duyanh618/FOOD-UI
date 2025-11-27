import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import './Header.css';

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { getTotalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          🍕 CHODO FOOD
        </Link>
        
        <nav className="nav">
          <Link to="/" className="nav-link">Trang chủ</Link>
          <Link to="/menu" className="nav-link">Thực đơn</Link>
          
          {isAuthenticated ? (
            <>
              <Link to="/cart" className="nav-link cart-link">
                🛒 Giỏ hàng
                {getTotalItems() > 0 && (
                  <span className="cart-badge">{getTotalItems()}</span>
                )}
              </Link>
              
              <div className="user-menu">
                <span className="user-name">Xin chào, {user?.username}</span>
                <button onClick={handleLogout} className="logout-btn">
                  Đăng xuất
                </button>
              </div>
            </>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="login-btn">Đăng nhập</Link>
              <Link to="/register" className="register-btn">Đăng ký</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;