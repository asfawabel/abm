import React from 'react';
import './CompanyInfo.css';

const CompanyInfo = () => {
  return (
    <section className="company-info">
      <div className="container">
        <div className="info-grid">
          <div className="info-card">
            <h3>Registered Polish Company</h3>
            <p>ABM Prosta Spółka Akcyjna is a fully registered and compliant Polish company with an active EU business bank account.</p>
          </div>
          <div className="info-card">
            <h3>B2B Sales Specialists</h3>
            <p>Providing telemarketing, email marketing, and lead generation services to startups and SMEs worldwide.</p>
          </div>
          <div className="info-card">
            <h3>Cost-Effective Solutions</h3>
            <p>European quality at competitive rates through our strategic operational model combining Polish management with Ethiopian delivery.</p>
          </div>
        </div>
        
        <div className="target-markets">
          <h3>Primary Target Markets</h3>
          <div className="market-flags">
            <span className="market-flag">🇺🇸 United States</span>
            <span className="market-flag">🇬🇧 United Kingdom</span>
            <span className="market-flag">🇨🇦 Canada</span>
            <span className="market-flag">🇦🇺 Australia</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyInfo;