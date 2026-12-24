import React, { useState } from 'react';
import './Services.css';

const servicesData = [
  {
    id: 'fullstack',
    number: '01',
    title: 'Full Stack Web Development',
    desc: 'Develop complete web applications using React, Django, REST APIs, and MySQL with scalable, modular architecture.',
    tags: ['React', 'Django', 'REST API', 'MySQL'],
    color: '#38bdf8',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    )
  },
  {
    id: 'business',
    number: '02',
    title: 'Business Websites',
    desc: 'Create responsive, modern websites for companies, startups, NGOs, educational institutions, and organizations.',
    tags: ['Branding', 'Responsive UI', 'SEO Optimized'],
    color: '#6366f1',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    )
  },
  {
    id: 'portfolio',
    number: '03',
    title: 'Portfolio Websites',
    desc: 'Design fast, professional, and visually engaging portfolios for students, freelancers, and ambitious professionals.',
    tags: ['Personal Brand', 'Animations', 'Fast Load'],
    color: '#a855f7',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    )
  },
  {
    id: 'ecommerce',
    number: '04',
    title: 'E-Commerce Solutions',
    desc: 'Build secure online stores with product management, shopping carts, checkout, user auth, and order processing.',
    tags: ['Product Catalog', 'Cart & Auth', 'Payment Ready'],
    color: '#ec4899',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="9" cy="21" r="1"/>
        <circle cx="20" cy="21" r="1"/>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
      </svg>
    )
  },
  {
    id: 'restapi',
    number: '05',
    title: 'REST API Development',
    desc: 'Develop secure and scalable REST APIs using Django REST Framework for seamless frontend-backend communication.',
    tags: ['DRF', 'Authentication', 'JSON APIs'],
    color: '#34d399',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
      </svg>
    )
  },
  {
    id: 'maintenance',
    number: '06',
    title: 'Website Maintenance & Improvements',
    desc: 'Fix bugs, improve UI/UX design, optimize web performance, upgrade security, and add new custom features.',
    tags: ['Bug Fixes', 'UI/UX Polish', 'Performance'],
    color: '#facc15',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
      </svg>
    )
  }
];

const whyChooseMeFeatures = [
  {
    title: 'Reliable Development',
    desc: 'Deliver clean, maintainable, and scalable code that adheres to industry engineering standards.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <polyline points="9 12 11 14 15 10"/>
      </svg>
    )
  },
  {
    title: 'Responsive Design',
    desc: 'Create websites that look visually stunning and function flawlessly across desktop, tablet, and mobile.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    )
  },
  {
    title: 'Performance Focused',
    desc: 'Optimize applications for lighting-fast load times, SEO accessibility, and fluid user interactions.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    )
  },
  {
    title: 'Client Collaboration',
    desc: 'Communicate transparently, provide regular progress updates, and build solutions tailored to your business goals.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    )
  }
];

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);

  const handleScrollToContact = (e) => {
    e.preventDefault();
    setSelectedService(null);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const navHeight = 80;
      const elementPosition = contactSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - navHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="services" className="section services-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">// SERVICES</span>
          <h2 className="section-title">How I Can Help</h2>
          <p className="section-description">
            I build modern, scalable, and user-focused digital solutions that help businesses and individuals establish a strong online presence.
          </p>
        </div>

        {/* 6 Premium Service Cards Grid */}
        <div className="services-grid">
          {servicesData.map((service) => (
            <div 
              key={service.id} 
              className="service-card glass-panel"
              style={{ '--service-color': service.color }}
            >
              {/* Card Top Row */}
              <div className="service-card-top">
                <div className="service-icon-box" style={{ color: service.color }}>
                  {service.icon}
                </div>
                <span className="service-number">{service.number}</span>
              </div>

              {/* Title & Description */}
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>

              {/* Tech Tags */}
              <div className="service-tags">
                {service.tags.map((tag) => (
                  <span key={tag} className="service-tag">{tag}</span>
                ))}
              </div>

              {/* Learn More Button */}
              <div className="service-card-action">
                <button 
                  type="button" 
                  className="service-learn-btn"
                  onClick={() => setSelectedService(service)}
                >
                  <span>Learn More</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>
              </div>

              {/* Radial Hover Glow Backdrop */}
              <div 
                className="service-glow" 
                style={{ background: `radial-gradient(circle, ${service.color}20 0%, transparent 70%)` }} 
              />
            </div>
          ))}
        </div>

        {/* Sub-section: Why Choose Me? */}
        <div className="why-choose-me-section">
          <div className="section-header align-center">
            <span className="section-subtitle">// THE DIFFERENCE</span>
            <h3 className="why-choose-title">Why Choose Me?</h3>
            <p className="section-description">
              Combining technical excellence with dedicated client support to deliver high-impact web applications.
            </p>
          </div>

          <div className="why-choose-grid">
            {whyChooseMeFeatures.map((item) => (
              <div key={item.title} className="why-choose-card glass-panel">
                <div className="why-choose-icon">
                  {item.icon}
                </div>
                <h4 className="why-choose-card-title">{item.title}</h4>
                <p className="why-choose-card-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Learn More Modal (UI Detail View) */}
      {selectedService && (
        <div className="service-modal-overlay" onClick={() => setSelectedService(null)}>
          <div className="service-modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
            <button 
              type="button" 
              className="modal-close-btn" 
              onClick={() => setSelectedService(null)}
              aria-label="Close modal"
            >
              ✕
            </button>

            <div className="modal-header">
              <div className="service-icon-box" style={{ color: selectedService.color }}>
                {selectedService.icon}
              </div>
              <div>
                <span className="section-subtitle">{selectedService.number} // SERVICE DETAILS</span>
                <h3 className="modal-title">{selectedService.title}</h3>
              </div>
            </div>

            <p className="modal-desc">{selectedService.desc}</p>

            <div className="modal-highlights">
              <h4>Key Deliverables:</h4>
              <ul>
                <li>Custom modular architecture engineered with React &amp; Django</li>
                <li>Fully responsive, cross-browser compatible interface</li>
                <li>Clean, documented code with version control (Git/GitHub)</li>
                <li>Performance optimization and SEO best practices</li>
              </ul>
            </div>

            <div className="modal-footer">
              <a href="#contact" className="btn btn-primary" onClick={handleScrollToContact}>
                Discuss Your Project
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
