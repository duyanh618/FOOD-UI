import React from 'react';
import { Link } from 'react-router-dom';
import ProductList from '../components/product/ProductList';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Chào mừng đến với CHODO FOOD</h1>
          <p>Đồ ăn ngon - Giao tận nơi - Phục vụ 24/7</p>
          <Link to="/menu" className="cta-button">
            Đặt món ngay
          </Link>
        </div>
        <div className="hero-image">
          <img src="/images/poster.png" alt="Delicious Food" />
        </div>
      </section>

      {/* Featured Categories */}
      <section className="featured-categories">
        <h2>Danh Mục Nổi Bật</h2>
        <div className="categories-grid">
          <Link to="/menu?category=1" className="category-card">
            <div className="category-icon">🍜</div>
            <span>Đồ Khô</span>
          </Link>
          <Link to="/menu?category=2" className="category-card">
            <div className="category-icon">🍣</div>
            <span>Món Nước</span>
          </Link>
          <Link to="/menu?category=3" className="category-card">
            <div className="category-icon">🍝</div>
            <span>Món ăn nổi bật</span>
          </Link>
          <Link to="/menu?category=4" className="category-card">
            <div className="category-icon">🍰</div>
            <span>Bánh</span>
          </Link>
        </div>
      </section>

      {/* Popular Products */}
      <section className="popular-products">
        <h2>Món Ăn Được Yêu Thích</h2>
        <ProductList />
      </section>

      {/* Promotions */}
      <section className="promotions">
        <div className="promotion-card">
          <h3>🎉 Ưu đãi đặc biệt</h3>
          <p>Giảm 20% cho đơn hàng đầu tiên</p>
        </div>
        <div className="promotion-card">
          <h3>🚚 Miễn phí vận chuyển</h3>
          <p>Cho đơn hàng từ 100.000đ</p>
        </div>
        <div className="promotion-card">
          <h3>⏰ Giao hàng nhanh</h3>
          <p>Trong vòng 30-45 phút</p>
        </div>
      </section>
    </div>
  );
};

export default Home;