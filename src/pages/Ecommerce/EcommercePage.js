import React, { useState } from 'react';
import EcommerceNav from '../../components/Ecommerce/EcommerceNav';
import HeroSection from '../../components/Ecommerce/HeroSection';
import ProductGrid from '../../components/Ecommerce/ProductGrid';
import CategoriesSection from '../../components/Ecommerce/CategoriesSection';
import FeaturedSection from '../../components/Ecommerce/FeaturedSection';
import TestimonialsSection from '../../components/Ecommerce/TestimonialsSection';
import FooterSection from '../../components/Ecommerce/FooterSection';

function EcommercePage() {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    setCartItems([...cartItems, product]);
    // In a real app, this would show a toast notification
    console.log('Added to cart:', product.name);
  };

  return (
    <div className="bg-white">
      <EcommerceNav cartCount={cartItems.length} />
      <HeroSection />
      <CategoriesSection />
      <ProductGrid onAddToCart={handleAddToCart} />
      <FeaturedSection />
      <TestimonialsSection />
      <FooterSection />
    </div>
  );
}

export default EcommercePage;
