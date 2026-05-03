import React from 'react';
import './TestimonialsSection.css';

function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      quote: "Exceptional service and outstanding results. Highly recommended for enterprise solutions.",
      author: "Sarah Johnson",
      title: "CEO, Tech Innovations Inc.",
      rating: 5
    },
    {
      id: 2,
      quote: "The best investment we made for our digital transformation. Support team is incredible.",
      author: "Michael Chen",
      title: "CTO, Global Systems Ltd.",
      rating: 5
    },
    {
      id: 3,
      quote: "Professional, reliable, and results-driven. Exceeded all our expectations.",
      author: "Emma Williams",
      title: "Director, Business Solutions Co.",
      rating: 5
    }
  ];

  return (
    <section className="testimonials-section">
      <div className="container-bold">
        <h2 className="section-title">WHAT OUR CLIENTS SAY</h2>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-stars">
                {'★'.repeat(testimonial.rating)}
              </div>
              <p className="testimonial-quote">"{testimonial.quote}"</p>
              <div className="testimonial-author">
                <h4>{testimonial.author}</h4>
                <p>{testimonial.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
