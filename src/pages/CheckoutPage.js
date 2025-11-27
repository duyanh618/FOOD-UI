import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../service/orderService';
import { toast } from 'react-toastify';
import './CheckoutPage.css';

const CheckoutPage = () => {
  const { cartItems, getTotalAmount, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    shippingAddress: user?.address || '',
    customerName: user?.fullName || '',
    customerPhone: user?.phone || '',
    customerEmail: user?.email || '',
    paymentMethod: 'COD',
    note: ''
  });

  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        items: cartItems.map(item => ({
          productId: item.product.id,
          quantity: item.quantity
        })),
        ...formData
      };

      const response = await orderService.createOrder(orderData);
      
      toast.success('Đặt hàng thành công!');
      await clearCart();
      navigate('/order-success', { 
        state: { order: response } 
      });
    } catch (error) {
      toast.error('Đặt hàng thất bại. Vui lòng thử lại.');
      console.error('Order error:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const totalAmount = getTotalAmount();
  const shippingFee = totalAmount > 0 ? 15000 : 0;
  const finalAmount = totalAmount + shippingFee;

  if (cartItems.length === 0) {
    return (
      <div className="empty-checkout">
        <h2>Giỏ hàng trống</h2>
        <p>Vui lòng thêm sản phẩm vào giỏ hàng trước khi thanh toán</p>
        <button 
          onClick={() => navigate('/menu')}
          className="back-to-menu-btn"
        >
          Quay lại thực đơn
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <h1>Thanh Toán</h1>
        
        <div className="checkout-content">
          {/* Left Column - Form */}
          <div className="checkout-form-section">
            <form onSubmit={handleSubmit} className="checkout-form">
              <div className="form-section">
                <h3>Thông Tin Giao Hàng</h3>
                
                <div className="form-group">
                  <label>Họ tên *</label>
                  <input
                    type="text"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleInputChange}
                    required
                    placeholder="Nhập họ tên người nhận"
                  />
                </div>

                <div className="form-group">
                  <label>Số điện thoại *</label>
                  <input
                    type="tel"
                    name="customerPhone"
                    value={formData.customerPhone}
                    onChange={handleInputChange}
                    required
                    placeholder="Nhập số điện thoại"
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="customerEmail"
                    value={formData.customerEmail}
                    onChange={handleInputChange}
                    placeholder="Nhập email"
                  />
                </div>

                <div className="form-group">
                  <label>Địa chỉ giao hàng *</label>
                  <textarea
                    name="shippingAddress"
                    value={formData.shippingAddress}
                    onChange={handleInputChange}
                    required
                    placeholder="Nhập địa chỉ giao hàng chi tiết"
                    rows="3"
                  />
                </div>

                <div className="form-group">
                  <label>Ghi chú</label>
                  <textarea
                    name="note"
                    value={formData.note}
                    onChange={handleInputChange}
                    placeholder="Ghi chú cho đơn hàng (tùy chọn)"
                    rows="2"
                  />
                </div>
              </div>

              <div className="form-section">
                <h3>Phương Thức Thanh Toán</h3>
                <div className="payment-options">
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="COD"
                      checked={formData.paymentMethod === 'COD'}
                      onChange={handleInputChange}
                    />
                    <span>💵 Thanh toán khi nhận hàng (COD)</span>
                  </label>
                  
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="BANK_TRANSFER"
                      checked={formData.paymentMethod === 'BANK_TRANSFER'}
                      onChange={handleInputChange}
                    />
                    <span>🏦 Chuyển khoản ngân hàng</span>
                  </label>
                  
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="E_WALLET"
                      checked={formData.paymentMethod === 'E_WALLET'}
                      onChange={handleInputChange}
                    />
                    <span>📱 Ví điện tử</span>
                  </label>
                </div>
              </div>

              <button 
                type="submit" 
                className="place-order-btn"
                disabled={loading}
              >
                {loading ? 'Đang xử lý...' : `Đặt Hàng - ${formatPrice(finalAmount)}`}
              </button>
            </form>
          </div>

          {/* Right Column - Order Summary */}
          <div className="order-summary-section">
            <div className="order-summary">
              <h3>Đơn Hàng Của Bạn</h3>
              
              <div className="order-items">
                {cartItems.map(item => (
                  <div key={item.id} className="order-item">
                    <div className="item-info">
                      <span className="item-name">{item.product.name}</span>
                      <span className="item-quantity">x{item.quantity}</span>
                    </div>
                    <span className="item-price">
                      {formatPrice(item.subtotal)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="order-totals">
                <div className="total-row">
                  <span>Tạm tính:</span>
                  <span>{formatPrice(totalAmount)}</span>
                </div>
                <div className="total-row">
                  <span>Phí vận chuyển:</span>
                  <span>{formatPrice(shippingFee)}</span>
                </div>
                <div className="total-row final-total">
                  <span>Tổng cộng:</span>
                  <span>{formatPrice(finalAmount)}</span>
                </div>
              </div>

              <div className="delivery-info">
                <p>🚚 Giao hàng trong 30-45 phút</p>
                <p>📞 Hotline: 1900-1234</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;