import React from 'react';
import './FeaturedSection.css';

function FeaturedSection() {
  return (
    <section className="featured-section">
      <div className="container-bold">
        <div className="featured-container">
          <div className="featured-content">
            <h2>WHY CHOOSE US?</h2>
            <p>We deliver excellence through innovative solutions tailored to your enterprise needs.</p>
            
            <div className="benefits-list">
              <div className="benefit-item">
                <div className="benefit-icon">✓</div>
                <div className="benefit-text">
                  <h4>Expert Support</h4>
                  <p>24/7 dedicated support team</p>
                </div>
              </div>
              
              <div className="benefit-item">
                <div className="benefit-icon">✓</div>
                <div className="benefit-text">
                  <h4>Premium Quality</h4>
                  <p>Industry-leading products</p>
                </div>
              </div>
              
              <div className="benefit-item">
                <div className="benefit-icon">✓</div>
                <div className="benefit-text">
                  <h4>Fast Delivery</h4>
                  <p>Quick implementation & onboarding</p>
                </div>
              </div>
              
              <div className="benefit-item">
                <div className="benefit-icon">✓</div>
                <div className="benefit-text">
                  <h4>Secure & Scalable</h4>
                  <p>Enterprise-grade security</p>
                </div>
              </div>
            </div>
          </div>

          <div className="featured-visual">
            <div className="featured-box-1"></div>
            <div className="featured-box-2"></div>
            <div className="featured-box-3"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedSection;
