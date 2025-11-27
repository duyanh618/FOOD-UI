import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './Header.css';

function Header() {
  const { getTotalItems } = useCart();
  const cartCount = getTotalItems();

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            🍕 CHODO FOOD
          </Link>
          <nav className="nav">
            <Link to="/">Trang Chủ</Link>
            <Link to="/menu">Thực Đơn</Link>
            <Link to="/cart" className="cart-link">
              🛒 Giỏ Hàng
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
            <Link to="/login">Đăng Nhập</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
