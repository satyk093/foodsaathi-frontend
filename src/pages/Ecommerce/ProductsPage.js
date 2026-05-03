import React, { useState } from 'react';
import EcommerceNav from '../../components/Ecommerce/EcommerceNav';
import FooterSection from '../../components/Ecommerce/FooterSection';
import './ProductsPage.css';

function ProductsPage() {
  const [cartItems, setCartItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  const products = [
    {
      id: 1,
      name: 'Enterprise Analytics Suite',
      price: 499,
      category: 'Professional Services',
      image: '📊',
      badge: 'BESTSELLER',
      description: 'Comprehensive analytics solution for enterprise data insights',
      rating: 4.8,
      reviews: 124
    },
    {
      id: 2,
      name: 'Cloud Integration Platform',
      price: 699,
      category: 'Digital Solutions',
      image: '☁️',
      badge: 'NEW',
      description: 'Seamless cloud integration for your entire ecosystem',
      rating: 4.9,
      reviews: 89
    },
    {
      id: 3,
      name: 'Advanced Automation Tool',
      price: 399,
      category: 'Enterprise Tools',
      image: '⚙️',
      badge: null,
      description: 'Automate your workflows with intelligent automation',
      rating: 4.7,
      reviews: 156
    },
    {
      id: 4,
      name: 'Business Intelligence Pro',
      price: 899,
      category: 'Business Intelligence',
      image: '📈',
      badge: 'POPULAR',
      description: 'Advanced BI tools for data-driven decisions',
      rating: 4.8,
      reviews: 203
    },
    {
      id: 5,
      name: 'Data Security Platform',
      price: 599,
      category: 'Digital Solutions',
      image: '🔒',
      badge: null,
      description: 'Enterprise-grade security for your data',
      rating: 4.9,
      reviews: 167
    },
    {
      id: 6,
      name: 'AI-Powered Assistant',
      price: 449,
      category: 'Enterprise Tools',
      image: '🤖',
      badge: 'NEW',
      description: 'Intelligent assistant powered by AI',
      rating: 4.6,
      reviews: 92
    },
    {
      id: 7,
      name: 'Strategic Consulting Package',
      price: 1299,
      category: 'Professional Services',
      image: '🎯',
      badge: 'PREMIUM',
      description: 'Expert consulting for business transformation',
      rating: 5.0,
      reviews: 78
    },
    {
      id: 8,
      name: 'Performance Monitoring Suite',
      price: 549,
      category: 'Business Intelligence',
      image: '📡',
      badge: null,
      description: 'Real-time performance monitoring and analytics',
      rating: 4.7,
      reviews: 134
    }
  ];

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  const handleAddToCart = (product) => {
    setCartItems([...cartItems, product]);
    console.log(`Added ${product.name} to cart`);
  };

  return (
    <div className="products-page">
      <EcommerceNav cartCount={cartItems.length} />
      
      <div className="products-container">
        <div className="page-header">
          <h1>ALL PRODUCTS</h1>
          <p>Explore our complete collection of enterprise solutions</p>
        </div>

        <div className="products-layout">
          <aside className="filters-sidebar">
            <div className="filter-group">
              <h3>CATEGORIES</h3>
              <div className="filter-options">
                {categories.map(cat => (
                  <button
                    key={cat}
                    className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>SORT BY</h3>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="featured">Featured</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </aside>

          <main className="products-main">
            <div className="products-count">
              Showing {sortedProducts.length} product{sortedProducts.length !== 1 ? 's' : ''}
            </div>

            <div className="products-grid">
              {sortedProducts.map(product => (
                <div key={product.id} className="product-card-detailed">
                  {product.badge && (
                    <div className="product-badge">{product.badge}</div>
                  )}

                  <div className="product-image-area">{product.image}</div>

                  <div className="product-details">
                    <p className="product-category">{product.category}</p>
                    <h3 className="product-title">{product.name}</h3>
                    <p className="product-description">{product.description}</p>

                    <div className="product-rating">
                      <span className="stars">{'★'.repeat(Math.floor(product.rating))}</span>
                      <span className="rating-value">{product.rating}</span>
                      <span className="reviews">({product.reviews} reviews)</span>
                    </div>

                    <div className="product-footer">
                      <p className="price">${product.price}</p>
                      <button 
                        className="btn-add-to-cart"
                        onClick={() => handleAddToCart(product)}
                      >
                        ADD TO CART
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>

      <FooterSection />
    </div>
  );
}

export default ProductsPage;
