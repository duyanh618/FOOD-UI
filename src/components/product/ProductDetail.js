import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productService } from '../../service/productService';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import Loading from '../common/Loading';
import { toast } from 'react-toastify';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const productData = await productService.getProductById(id);
        setProduct(productData);
      } catch (error) {
        console.error('Error fetching product:', error);
        toast.error('Không thể tải thông tin sản phẩm');
        navigate('/menu');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, navigate]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error('Vui lòng đăng nhập để thêm vào giỏ hàng');
      navigate('/login');
      return;
    }

    const result = await addToCart(product.id, quantity);
    
    if (result.success) {
      toast.success(`Đã thêm ${quantity} sản phẩm vào giỏ hàng!`);
      setQuantity(1);
    } else {
      toast.error(result.message);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  if (loading) return <Loading />;
  
  if (!product) return <div className="error-message">Sản phẩm không tồn tại</div>;

  return (
    <div className="product-detail">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Quay lại
      </button>

      <div className="product-detail-content">
        <div className="product-image-section">
          <img 
            src={product.imageUrl || '/images/default-food.jpg'} 
            alt={product.name}
            className="product-detail-image"
            onError={(e) => {
              e.target.src = '/images/default-food.jpg';
            }}
          />
        </div>

        <div className="product-info-section">
          <h1 className="product-detail-name">{product.name}</h1>
          
          <p className="product-detail-price">{formatPrice(product.price)}</p>
          
          <div className="product-status">
            <span className={`status ${product.available ? 'available' : 'unavailable'}`}>
              {product.available ? '🟢 Còn hàng' : '🔴 Hết hàng'}
            </span>
          </div>

          <p className="product-detail-description">{product.description}</p>

          {product.available && (
            <div className="add-to-cart-section">
              <div className="quantity-selector">
                <label>Số lượng:</label>
                <div className="quantity-controls">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <span className="quantity-display">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)}>+</button>
                </div>
              </div>

              <button 
                className="add-to-cart-button"
                onClick={handleAddToCart}
              >
                🛒 Thêm vào giỏ hàng - {formatPrice(product.price * quantity)}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;