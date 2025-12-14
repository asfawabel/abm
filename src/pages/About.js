import React from 'react';
import './About.css';

const About = () => {
  const team = [
    {
      name: "Abel Asfaw Baye",
      title: "CEO & Co-Founder",
      location: "Kraków, Poland",
      expertise: ["Scale Strategy", "Client Growth", "Global Operations", "Team Building"],
      background: "Leads our mission to help companies scale through world-class teams"
    },
    {
      name: "Becca Habebe",
      title: "COO",
      location: "Operations Leadership",
      expertise: ["Team Excellence", "Process Scaling", "Quality Systems", "Growth Execution"],
      background: "Builds and scales world-class operations for client success"
    },
    {
      name: "Feven Tasew",
      title: "CMO",
      location: "Growth Strategy",
      expertise: ["Market Expansion", "Brand Scaling", "Client Acquisition", "Growth Marketing"],
      background: "Drives growth through strategic marketing and client success"
    },
    {
      name: "Mhretab Birhanu",
      title: "Operations Lead",
      location: "Team Excellence",
      expertise: ["Team Development", "Performance Scaling", "Process Optimization", "Quality Assurance"],
      background: "Ensures world-class team performance and client delivery"
    }
  ];

  const scalingBenefits = [
    {
      icon: "⚡",
      title: "Scale Faster",
      description: "Rapidly expand your operations without the overhead of traditional hiring"
    },
    {
      icon: "🏆",
      title: "World-Class Talent",
      description: "Access top-tier professionals vetted for excellence and growth mindset"
    },
    {
      icon: "📈",
      title: "Smart Growth",
      description: "Data-driven approach to scaling that maximizes ROI and minimizes risk"
    },
    {
      icon: "🌍",
      title: "Global Reach",
      description: "Polish company with global operational capabilities for international growth"
    }
  ];

  const whatYouGet = [
    {
      title: "More Than Outsourcing",
      description: "We become an extension of your team, not just a vendor. Strategic partnership focused on your growth.",
      features: ["Strategic partnership", "Growth alignment", "Dedicated teams", "Shared success goals"]
    },
    {
      title: "What You Truly Deserve",
      description: "Premium quality at accessible prices. European standards with global talent efficiency.",
      features: ["Premium quality", "Transparent pricing", "EU compliance", "No hidden costs"]
    },
    {
      title: "Scale With Confidence",
      description: "Proven systems and processes that ensure quality as you grow. Scalable solutions that evolve with you.",
      features: ["Proven systems", "Quality assurance", "Flexible scaling", "Future-proof solutions"]
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="scaling-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Scale your company <span className="highlight">faster</span> and <span className="highlight">smarter</span>
            </h1>
            <p className="hero-subtitle">
              by building a world class team with ABM
            </p>
            <p className="hero-tagline">
              Whether you're a fast-growing startup or an established global brand, 
              working with ABM means you get more than outsourcing. You get what you truly deserve.
            </p>
          </div>
        </div>
      </section>

      {/* Scaling Benefits */}
      <section className="scaling-benefits">
        <div className="container">
          <div className="section-header">
            <h2>The ABM Scaling Advantage</h2>
            <p className="section-description">
              We don't just provide services—we build the teams that drive your growth
            </p>
          </div>
          <div className="benefits-grid">
            {scalingBenefits.map((benefit, index) => (
              <div className="benefit-card glass-card" key={index}>
                <div className="benefit-icon">{benefit.icon}</div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get Section */}
      <section className="what-you-get">
        <div className="container">
          <div className="section-header">
            <h2>More Than Outsourcing</h2>
            <p className="section-description">
              A partnership designed for growth and success
            </p>
          </div>
          <div className="value-grid">
            {whatYouGet.map((value, index) => (
              <div className="value-card glass-card" key={index}>
                <h3>{value.title}</h3>
                <p className="value-description">{value.description}</p>
                <ul className="value-features">
                  {value.features.map((feature, fIndex) => (
                    <li key={fIndex}>
                      <span className="check-icon">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="our-story">
        <div className="container">
          <div className="story-content glass-card">
            <div className="story-text">
              <h2>Built for Growth</h2>
              <p>
                <strong>ABM Prosta Spółka Akcyjna</strong> was founded on a simple premise: 
                companies deserve better than traditional outsourcing. They deserve partners 
                who understand growth, who build teams that scale with ambition, and who 
                deliver world-class quality at every stage.
              </p>
              <p>
                As a Polish-registered EU company, we combine European business standards 
                with global operational excellence. We're not just another B2B service provider—we're 
                growth architects, team builders, and scaling specialists.
              </p>
              <p>
                Our mission is to help companies like yours achieve more, grow faster, and 
                compete smarter by providing access to the teams you need to succeed.
              </p>
            </div>
            <div className="scaling-stats">
              <div className="stat">
                <div className="stat-number">World-Class</div>
                <div className="stat-label">Team Quality</div>
              </div>
              <div className="stat">
                <div className="stat-number">Scale Faster</div>
                <div className="stat-label">Growth Acceleration</div>
              </div>
              <div className="stat">
                <div className="stat-number">EU Standards</div>
                <div className="stat-label">Quality Assurance</div>
              </div>
              <div className="stat">
                <div className="stat-number">Smart Growth</div>
                <div className="stat-label">Strategic Scaling</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="leadership-team">
        <div className="container">
          <div className="section-header">
            <h2>Growth Leadership</h2>
            <p className="section-description">
              Experts in scaling companies through world-class team building
            </p>
          </div>
          <div className="team-grid">
            {team.map((member, index) => (
              <div className="team-member glass-card" key={index}>
                <div className="member-header">
                  <h3>{member.name}</h3>
                  <p className="member-title">{member.title}</p>
                  <p className="member-location">{member.location}</p>
                </div>
                <p className="member-background">{member.background}</p>
                <div className="member-expertise">
                  <h4>Scaling Expertise</h4>
                  <div className="expertise-tags">
                    {member.expertise.map((skill, skillIndex) => (
                      <span className="expertise-tag" key={skillIndex}>{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-info glass-card">
            <h2>Ready to Learn More?</h2>
            <p>
              Contact us to discuss how ABM can help scale your company with a world-class team.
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

export default About;