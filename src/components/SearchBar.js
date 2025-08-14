import React, { useState } from 'react';
import './SearchBar.css';

const SearchBar = ({ onSearch, onCategoryFilter }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'Laptops', label: 'Laptops' },
    { value: 'Television', label: 'Television' },
    { value: 'Mobiles', label: 'Mobiles' },
    { value: 'Earphones', label: 'Earphones' },
    { value: 'Computer Appliances', label: 'Computer Appliances' },
    { value: 'Watches', label: 'Watches' }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  const handleCategoryChange = (e) => {
    const category = e.target.value;
    setSelectedCategory(category);
    onCategoryFilter(category);
  };

  const handleQuickSearch = (term) => {
    setSearchTerm(term);
    onSearch(term);
  };

  const quickSearches = [
    'Gaming Laptops',
    'Smart TVs',
    'Wireless Earbuds',
    'Smart Watches'
  ];

  return (
    <div className="search-section">
      <div className="search-container">
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-input-group">
            <select 
              value={selectedCategory} 
              onChange={handleCategoryChange}
              className="category-select"
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Search for products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-btn">
              🔍 Search
            </button>
          </div>
        </form>
        
        <div className="quick-searches">
          <span className="quick-label">Quick Search:</span>
          {quickSearches.map((term, index) => (
            <button
              key={index}
              onClick={() => handleQuickSearch(term)}
              className="quick-search-btn"
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
