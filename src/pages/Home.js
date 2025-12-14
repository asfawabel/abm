import React from 'react';
import Hero from '../components/Hero';
import CompanyInfo from '../components/CompanyInfo';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <Hero />
      <CompanyInfo />
      
      <section className="why-choose-us">
        <div className="container">
          <h2>Why Choose ABM P.S.A.</h2>
          <div className="reasons-grid">
            <div className="reason-card glass-card">
              <div className="reason-icon">🇵🇱</div>
              <h3>EU Registered Company</h3>
              <p>Fully registered Polish company with EU compliance and business banking</p>
            </div>
            <div className="reason-card glass-card">
              <div className="reason-icon">🏆</div>
              <h3>Quality Focus</h3>
              <p>European management ensures consistent quality and professionalism</p>
            </div>
            <div className="reason-card glass-card">
              <div className="reason-icon">🌍</div>
              <h3>Global Expertise</h3>
              <p>Access to highly skilled professionals for global market outreach</p>
            </div>
            <div className="reason-card glass-card">
              <div className="reason-icon">⚡</div>
              <h3>Efficient Operations</h3>
              <p>Optimized processes for effective B2B sales solutions</p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-prompt">
        <div className="container">
          <div className="contact-info glass-card">
            <h3>Interested in Our Services?</h3>
            <p>
              Contact us to learn more about how ABM Prosta Spółka Akcyjna 
              can support your B2B sales needs.
            </p>
            <div className="contact-details">
              <p><strong>Email:</strong> abelasfaw000@gmail.com</p>
              <p><strong>Location:</strong> Kraków, Poland</p>
              <p><strong>Company:</strong> ABM Prosta Spółka Akcyjna</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;