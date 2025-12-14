import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>ABM Prosta Spółka Akcyjna</h3>
            <p className="footer-description">
              Polish-registered EU company providing premium B2B sales services globally.
            </p>
            <address>
              UL. KALWARYJSKA 69 / 9<br />
              30-504 KRAKÓW<br />
              POLAND
            </address>
          </div>

          <div className="footer-section">
            <h3>Services</h3>
            <ul>
              <li>B2B Telemarketing</li>
              <li>Email Marketing</li>
              <li>Lead Generation</li>
              <li>CRM Support</li>
              <li>Sales Campaigns</li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Target Markets</h3>
            <div className="market-list">
              <span>🇺🇸 United States</span>
              <span>🇬🇧 United Kingdom</span>
              <span>🇨🇦 Canada</span>
              <span>🇦🇺 Australia</span>
            </div>
          </div>

          <div className="footer-section">
            <h3>Contact</h3>
            <p>EU Business Inquiries</p>
            <p>Email: contact@abm-psa.com</p>
            <p>Based in Kraków, Poland</p>
            <button className="footer-cta">Get Quote</button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} ABM Prosta Spółka Akcyjna. All rights reserved.</p>
          <p>Registered Polish Company | EU Compliant | VAT Registered</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;