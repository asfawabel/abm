import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="company-badges">
          <span className="badge badge-legal">ABM Prosta Spółka Akcyjna</span>
          <span className="badge badge-registered">Registered Polish Company</span>
        </div>
        <h1>Premium B2B Sales Services</h1>
        <p className="hero-subtitle">
          Polish-registered EU company delivering high-quality telemarketing, 
          email marketing, and lead generation services with global operational expertise.
        </p>
        <div className="hero-highlights">
          <div className="highlight">
            <span className="highlight-number">🇵🇱</span>
            <span className="highlight-text">EU Company</span>
          </div>
          <div className="highlight">
            <span className="highlight-number">🌍</span>
            <span className="highlight-text">Global Operations</span>
          </div>
          <div className="highlight">
            <span className="highlight-number">💼</span>
            <span className="highlight-text">B2B Specialists</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;