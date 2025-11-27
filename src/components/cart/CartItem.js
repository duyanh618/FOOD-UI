import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { toast } from 'react-toastify';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { updateCartItem, removeFromCart } = useCart();
  const [quantity, setQuantity] = useState(item.quantity);
  const [updating, setUpdating] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleQuantityChange = async (newQuantity) => {
    if (newQuantity < 1) return;
    
    setUpdating(true);
    setQuantity(newQuantity);
    
    const result = await updateCartItem(item.id, newQuantity);
    
    if (!result.success) {
      toast.error(result.message);
      setQuantity(item.quantity); // Revert on error
    }
    
    setUpdating(false);
  };

  const handleRemove = async () => {
    const result = await removeFromCart(item.id);
    
    if (!result.success) {
      toast.error(result.message);
    }
  };

  return (
    <div className="cart-item">
      <div className="item-info">
        <img 
          src={item.product.imageUrl || '/images/default-food.jpg'} 
          alt={item.product.name}
          className="item-image"
        />
        <div className="item-details">
          <h4 className="item-name">{item.product.name}</h4>
          <p className="item-price">{formatPrice(item.product.price)}</p>
        </div>
      </div>
      
      <div className="quantity-controls">
        <button 
          onClick={() => handleQuantityChange(quantity - 1)}
          disabled={quantity <= 1 || updating}
        >
          -
        </button>
        <span className="quantity">{quantity}</span>
        <button 
          onClick={() => handleQuantityChange(quantity + 1)}
          disabled={updating}
        >
          +
        </button>
      </div>
      
      <div className="item-subtotal">
        {formatPrice(item.subtotal)}
      </div>
      
      <div className="item-actions">
        <button 
          className="remove-btn"
          onClick={handleRemove}
          disabled={updating}
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default CartItem;