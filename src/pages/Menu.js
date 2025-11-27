import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductList from '../components/product/ProductList';
import { productService } from '../service/productService';
import './Menu.css';

const Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || ''
  );
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        // This would normally come from an API
        const mockCategories = [
          { id: 1, name: 'Đồ Khô' },
          { id: 2, name: 'Món Nước' },
          { id: 3, name: 'Món mới' },
          { id: 4, name: 'Tráng Miệng' },
          { id: 5, name: 'Đồ Uống' }
        ];
        setCategories(mockCategories);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    if (categoryId) {
      setSearchParams({ category: categoryId });
    } else {
      setSearchParams({});
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="menu-page">
      <div className="menu-header">
        <h1>Thực Đơn</h1>
        <p>Khám phá các món ăn ngon của chúng tôi</p>
      </div>

      <div className="menu-content">
        {/* Sidebar Filters */}
        <div className="filters-sidebar">
          <div className="filter-section">
            <h3>Danh Mục</h3>
            <div className="category-list">
              <button
                className={`category-btn ${!selectedCategory ? 'active' : ''}`}
                onClick={() => handleCategorySelect('')}
              >
                Tất Cả
              </button>
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`category-btn ${selectedCategory == category.id ? 'active' : ''}`}
                  onClick={() => handleCategorySelect(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h3>Giá</h3>
            <div className="price-filters">
              <label className="price-option">
                <input type="radio" name="price" value="all" defaultChecked />
                Tất cả giá
              </label>
              <label className="price-option">
                <input type="radio" name="price" value="under30" />
                Dưới 30.000đ
              </label>
              <label className="price-option">
                <input type="radio" name="price" value="30-50" />
                30.000đ - 50.000đ
              </label>
              <label className="price-option">
                <input type="radio" name="price" value="over50" />
                Trên 50.000đ
              </label>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="products-main">
          <div className="products-header">
            <div className="search-box">
              <input
                type="text"
                placeholder="Tìm món ăn..."
                value={searchTerm}
                onChange={handleSearch}
                className="search-input"
              />
              <button className="search-btn">🔍</button>
            </div>
            
            <div className="sort-options">
              <select className="sort-select">
                <option value="popular">Phổ biến nhất</option>
                <option value="price-low">Giá thấp đến cao</option>
                <option value="price-high">Giá cao đến thấp</option>
                <option value="rating">Đánh giá cao nhất</option>
              </select>
            </div>
          </div>

          <ProductList categoryId={selectedCategory} searchTerm={searchTerm} />
        </div>
      </div>
    </div>
  );
};

export default Menu;