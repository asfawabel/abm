import React from 'react';
import './Contact.css';

const Contact = () => {
  const contactMethods = [
    {
      icon: '📧',
      title: 'Primary Email',
      contact: 'abm@abm.com.et',
      description: 'For all business inquiries and service information'
    },
    {
      icon: '📧',
      title: 'Secondary Email',
      contact: 'abelasfaw000@gmail.com',
      description: 'For direct communication with management'
    },
    {
      icon: '🏢',
      title: 'Company Address',
      contact: 'UL. KALWARYJSKA 69 / 9, 30-504 KRAKÓW, POLAND',
      description: 'European headquarters location'
    },
    {
      icon: '🌐',
      title: 'Business Type',
      contact: 'ABM Prosta Spółka Akcyjna',
      description: 'Registered Polish Joint-Stock Company'
    }
  ];

  const responseInfo = {
    title: 'Response Time',
    details: [
      'We typically respond to emails within 24 business hours',
      'For urgent matters, please include "URGENT" in your email subject',
      'Operating hours: Monday to Friday, 9:00 AM - 5:00 PM CET',
      'All communications are handled from our European headquarters'
    ]
  };

  const targetMarkets = [
    { flag: '🇺🇸', name: 'United States', timezone: 'EST/CST/PST' },
    { flag: '🇬🇧', name: 'United Kingdom', timezone: 'GMT/BST' },
    { flag: '🇨🇦', name: 'Canada', timezone: 'EST/PST' },
    { flag: '🇦🇺', name: 'Australia', timezone: 'AEST/AWST' }
  ];

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <h1>Contact ABM Prosta Spółka Akcyjna</h1>
          <p>Get in touch with our European headquarters in Poland</p>
        </div>
      </section>

      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Information Cards */}
            <div className="contact-methods">
              <h2>Contact Information</h2>
              <p className="section-intro">
                Reach out to us via email for all business inquiries and partnership opportunities.
              </p>
              
              <div className="contact-cards-grid">
                {contactMethods.map((method, index) => (
                  <div className="contact-card glass-card" key={index}>
                    <div className="contact-icon">{method.icon}</div>
                    <h3>{method.title}</h3>
                    <p className="contact-detail">{method.contact}</p>
                    <p className="contact-description">{method.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Headquarters Information */}
            <div className="headquarters-info">
              <div className="headquarters-card glass-card">
                <h2>🇵🇱 European Headquarters</h2>
                <div className="headquarters-content">
                  <div className="address-section">
                    <h3>Registered Address</h3>
                    <address>
                      ABM Prosta Spółka Akcyjna<br />
                      UL. KALWARYJSKA 69 / 9<br />
                      30-504 KRAKÓW<br />
                      POLAND
                    </address>
                    <div className="company-details">
                      <div className="detail-item">
                        <span className="detail-label">Company Type:</span>
                        <span className="detail-value">Prosta Spółka Akcyjna</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Registration:</span>
                        <span className="detail-value">Polish Business Register</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">VAT:</span>
                        <span className="detail-value">EU VAT Registered</span>
                      </div>
                    </div>
                  </div>

                  <div className="services-section">
                    <h3>Business Services</h3>
                    <ul className="services-list">
                      <li>B2B Telemarketing</li>
                      <li>Email Marketing</li>
                      <li>Lead Generation</li>
                      <li>Sales Campaign Management</li>
                      <li>CRM Support</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Response Information */}
              <div className="response-card glass-card">
                <h3>{responseInfo.title}</h3>
                <ul className="response-details">
                  {responseInfo.details.map((detail, index) => (
                    <li key={index}>
                      <span className="check-icon">✓</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Target Markets */}
              <div className="markets-card glass-card">
                <h3>Target Markets & Time Zones</h3>
                <div className="markets-grid">
                  {targetMarkets.map((market, index) => (
                    <div className="market-item" key={index}>
                      <div className="market-flag">{market.flag}</div>
                      <div className="market-info">
                        <div className="market-name">{market.name}</div>
                        <div className="market-timezone">{market.timezone}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;