import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      title: "B2B Telemarketing",
      description: "Professional outbound calling services for lead generation, appointment setting, and market research. Our teams are trained in effective communication and sales techniques.",
      features: ["Native English Speakers", "Industry Specialization", "CRM Integration", "Performance Tracking"]
    },
    {
      title: "Email Marketing & Automation",
      description: "Complete email campaign management from strategy development to execution and comprehensive analytics. We build and nurture relationships through targeted communications.",
      features: ["List Building & Management", "Campaign Design", "A/B Testing", "Analytics & Reporting"]
    },
    {
      title: "Lead Generation & CRM Support",
      description: "Comprehensive lead generation services with full CRM setup and management. We identify and qualify potential clients for your business.",
      features: ["Qualified Lead Delivery", "CRM Setup", "Lead Nurturing", "Pipeline Management"]
    },
    {
      title: "Sales Campaign Management",
      description: "End-to-end sales campaign management including strategy development, multi-channel execution, and performance optimization.",
      features: ["Campaign Strategy", "Multi-channel Execution", "Performance Analytics", "ROI Optimization"]
    }
  ];

  const targetIndustries = [
    "SaaS & Technology",
    "Healthcare Services",
    "Education & EdTech",
    "Financial Services",
    "Professional Services",
    "Manufacturing & Industrial"
  ];

  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="container">
          <h1>Our B2B Sales Services</h1>
          <p className="subtitle">European-managed, globally delivered sales solutions</p>
        </div>
      </section>

      <section className="services-list">
        <div className="container">
          <div className="services-grid">
            {services.map((service, index) => (
              <div className="service-card glass-card" key={index}>
                <h3>{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <div className="service-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="industries-served">
        <div className="container">
          <h2>Industries We Serve</h2>
          <p className="section-description">
            Our expertise spans multiple industries with specialized knowledge in each sector
          </p>
          <div className="industries-grid">
            {targetIndustries.map((industry, index) => (
              <div className="industry-card glass-card" key={index}>
                <div className="industry-icon">🏢</div>
                <h4>{industry}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-prompt">
        <div className="container">
          <div className="contact-info glass-card">
            <h3>Service Inquiries</h3>
            <p>
              For detailed information about our services and how we can support 
              your specific business needs, please contact us.
            </p>
            <div className="contact-details">
              <p><strong>Contact Email:</strong> abelasfaw000@gmail.com</p>
              <p><strong>European Headquarters:</strong> Kraków, Poland</p>
              <p><strong>Company:</strong> ABM Prosta Spółka Akcyjna</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;