import React, { useState } from 'react';
import './ProductGrid.css';

function ProductGrid({ onAddToCart }) {
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: 'Enterprise Analytics Suite',
      price: '$499',
      category: 'Professional Services',
      image: '📊',
      badge: 'BESTSELLER'
    },
    {
      id: 2,
      name: 'Cloud Integration Platform',
      price: '$699',
      category: 'Digital Solutions',
      image: '☁️',
      badge: 'NEW'
    },
    {
      id: 3,
      name: 'Advanced Automation Tool',
      price: '$399',
      category: 'Enterprise Tools',
      image: '⚙️',
      badge: null
    },
    {
      id: 4,
      name: 'Business Intelligence Pro',
      price: '$899',
      category: 'Business Intelligence',
      image: '📈',
      badge: 'POPULAR'
    },
    {
      id: 5,
      name: 'Data Security Platform',
      price: '$599',
      category: 'Digital Solutions',
      image: '🔒',
      badge: null
    },
    {
      id: 6,
      name: 'AI-Powered Assistant',
      price: '$449',
      category: 'Enterprise Tools',
      image: '🤖',
      badge: 'NEW'
    },
    {
      id: 7,
      name: 'Strategic Consulting Package',
      price: '$1,299',
      category: 'Professional Services',
      image: '🎯',
      badge: 'PREMIUM'
    },
    {
      id: 8,
      name: 'Performance Monitoring Suite',
      price: '$549',
      category: 'Business Intelligence',
      image: '📡',
      badge: null
    }
  ];

  return (
    <section className="products-section">
      <div className="container-bold">
        <div className="products-header">
          <h2 className="section-title">FEATURED PRODUCTS</h2>
          <button className="btn-secondary view-all-btn">View All Products →</button>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div
              key={product.id}
              className="product-card"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {product.badge && (
                <div className="product-badge">{product.badge}</div>
              )}

              <div className="product-image-wrapper">
                <div className="product-image">{product.image}</div>
              </div>

              <div className="product-info">
                <p className="product-category">{product.category}</p>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">{product.price}</p>

                <div className="product-actions">
                  <button 
                    className="btn-add-to-cart"
                    onClick={() => onAddToCart(product)}
                  >
                    ADD TO CART
                  </button>
                  <button className="btn-wishlist">♡</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductGrid;
