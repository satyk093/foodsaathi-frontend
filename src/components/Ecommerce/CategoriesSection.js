import React from 'react';
import './CategoriesSection.css';

function CategoriesSection() {
  const categories = [
    {
      id: 1,
      name: 'Professional Services',
      icon: '📊',
      count: '24 Products'
    },
    {
      id: 2,
      name: 'Digital Solutions',
      icon: '💻',
      count: '18 Products'
    },
    {
      id: 3,
      name: 'Enterprise Tools',
      icon: '⚙️',
      count: '32 Products'
    },
    {
      id: 4,
      name: 'Business Intelligence',
      icon: '📈',
      count: '15 Products'
    }
  ];

  return (
    <section className="categories-section">
      <div className="container-bold">
        <h2 className="section-title">SHOP BY CATEGORY</h2>
        <div className="categories-grid">
          {categories.map((category) => (
            <div key={category.id} className="category-card">
              <div className="category-icon">{category.icon}</div>
              <h3 className="category-name">{category.name}</h3>
              <p className="category-count">{category.count}</p>
              <button className="category-btn">Browse →</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategoriesSection;
