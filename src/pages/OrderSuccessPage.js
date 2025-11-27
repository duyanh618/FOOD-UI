import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import './OrderSuccessPage.css';

const OrderSuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state?.order;

  if (!order) {
    return (
      <div className="order-success-page">
        <div className="success-container">
          <h2>Không tìm thấy thông tin đơn hàng</h2>
          <Link to="/" className="back-home-btn">
            Về trang chủ
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="order-success-page">
      <div className="success-container">
        <div className="success-icon">✅</div>
        <h1>Đặt Hàng Thành Công!</h1>
        
        <div className="order-details">
          <div className="detail-row">
            <span>Mã đơn hàng:</span>
            <strong>{order.orderNumber}</strong>
          </div>
          <div className="detail-row">
            <span>Tổng tiền:</span>
            <strong>{formatPrice(order.totalAmount)}</strong>
          </div>
          <div className="detail-row">
            <span>Trạng thái:</span>
            <span className="status pending">Đang xử lý</span>
          </div>
          <div className="detail-row">
            <span>Thời gian dự kiến:</span>
            <span>30-45 phút</span>
          </div>
        </div>

        <div className="success-actions">
          <button 
            onClick={() => navigate('/orders')}
            className="view-orders-btn"
          >
            Xem đơn hàng của tôi
          </button>
          <Link to="/menu" className="continue-shopping-btn">
            Tiếp tục mua sắm
          </Link>
        </div>

        <div className="support-info">
          <p>📞 Cần hỗ trợ? Gọi ngay: <strong>1900-1234</strong></p>
          <p>📧 Hoặc email: <strong>support@fooddelivery.com</strong></p>
        </div>
      </div>
    </div>
  );
};

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(price);
};

export default OrderSuccessPage;