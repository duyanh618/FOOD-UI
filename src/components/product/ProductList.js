import React, { useState, useEffect } from 'react';
import { productService } from '../../service/productService';
import ProductCard from './ProductCard';
import Loading from '../common/Loading';
import './ProductList.css';

const ProductList = ({ categoryId }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        let data;
        
        if (categoryId) {
          data = await productService.getProductsByCategory(categoryId);
        } else {
          data = await productService.getAllProducts();
        }
        
        // Filter only available products
        const availableProducts = data.content ? 
          data.content.filter(product => product.available) : 
          data.filter(product => product.available);
        
        setProducts(availableProducts);
      } catch (error) {
        setError('Không thể tải danh sách sản phẩm');
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryId]);

  if (loading) return <Loading />;
  
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="product-list">
      <h2 className="section-title">Danh sách món ăn</h2>
      
      {products.length === 0 ? (
        <div className="empty-state">
          <p>Không có sản phẩm nào</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;