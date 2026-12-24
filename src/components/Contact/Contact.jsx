import React, { useState } from 'react';
import './Contact.css';

const contactInfo = [
  {
    label: 'Name',
    value: 'Sreehari Sivan',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    )
  },
  {
    label: 'Role',
    value: 'Full Stack Web Developer',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="16 18 22 12 16 6"/>
        <polyline points="8 6 2 12 8 18"/>
      </svg>
    )
  },
  {
    label: 'Location',
    value: 'Kerala, India',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    )
  },
  {
    label: 'Availability',
    value: 'Open to Full-Time Opportunities',
    highlight: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
      </svg>
    )
  },
  {
    label: 'Email',
    value: 'sreeharisivan07@gmail.com',
    link: 'mailto:sreeharisivan07@gmail.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    )
  }
];

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/Sreehari-07',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
      </svg>
    )
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/sreehari-sivan',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect x="2" y="9" width="4" height="12"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    )
  },
  {
    name: 'Email',
    url: 'mailto:sreeharisivan07@gmail.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    )
  }
];

const faqData = [
  {
    q: 'How soon will you respond?',
    a: 'Usually within 24 hours. I respond promptly to inquiries regarding full-stack developer roles, interviews, and collaboration opportunities.'
  },
  {
    q: 'What technologies do you work with?',
    a: 'My core stack includes React, JavaScript (ES6+), Python, Django, Django REST Framework, MySQL, HTML5, CSS3, Vite, and Git.'
  }
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    project_type: 'Job Opportunity',
    message: ''
  });

  const [formState, setFormState] = useState({
    status: 'idle', // 'idle' | 'loading' | 'success' | 'error'
    message: ''
  });

  const [openFaq, setOpenFaq] = useState(0); // first question open by default

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormState({ status: 'loading', message: 'Sending message...' });

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'YOUR_WEB3FORMS_ACCESS_KEY_HERE';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: accessKey,
          from_name: formData.name,
          subject: formData.subject || `New Contact Form Submission: ${formData.project_type}`,
          name: formData.name,
          email: formData.email,
          company: formData.company || 'N/A',
          project_type: formData.project_type,
          message: formData.message
        })
      });

      const result = await response.json();

      if (result.success) {
        setFormState({
          status: 'success',
          message: 'Thank you! Your message has been sent successfully. I will get back to you within 24 hours.'
        });
        setFormData({
          name: '',
          email: '',
          company: '',
          subject: '',
          project_type: 'Job Opportunity',
          message: ''
        });
      } else {
        setFormState({
          status: 'error',
          message: result.message || 'Something went wrong. Please try emailing me directly at sreeharisivan07@gmail.com'
        });
      }
    } catch (err) {
      setFormState({
        status: 'error',
        message: 'Unable to connect. Please check your internet connection or email sreeharisivan07@gmail.com directly.'
      });
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">// CONTACT</span>
          <h2 className="section-title">Let's Work Together</h2>
          <p className="section-description">
            Whether you have a full-time opportunity, an interview invitation, or just want to connect, I'd love to hear from you.
          </p>
        </div>

        {/* 2-Column Main Contact Layout */}
        <div className="contact-grid">
          {/* Left Side: Contact Information & Socials */}
          <div className="contact-info-col">
            <div className="info-card-wrapper glass-panel">
              <h3 className="info-heading">Contact Information</h3>
              <p className="info-bio-text">
                "I'm always interested in discussing full-stack engineering roles, React/Django development, challenging technical problems, and exciting career opportunities."
              </p>

              {/* Details Cards List */}
              <div className="contact-details-grid">
                {contactInfo.map((info) => (
                  <div key={info.label} className="contact-detail-card">
                    <div className="detail-icon-box">{info.icon}</div>
                    <div className="detail-info-text">
                      <span className="detail-lbl">{info.label}</span>
                      {info.link ? (
                        <a href={info.link} className="detail-val-link">
                          {info.value}
                        </a>
                      ) : (
                        <span className={`detail-val ${info.highlight ? 'val-highlight' : ''}`}>
                          {info.value}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links Group */}
              <div className="social-links-box">
                <h4 className="social-heading">Connect With Me:</h4>
                <div className="social-icon-btns">
                  {socialLinks.map((soc) => (
                    <a
                      key={soc.name}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-btn"
                      aria-label={soc.name}
                    >
                      {soc.icon}
                      <span className="social-tooltip">{soc.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Glassmorphism Contact Form */}
          <div className="contact-form-col">
            <div className="contact-form-card glass-panel">
              <h3 className="form-heading">Send A Message</h3>

              {formState.status === 'success' && (
                <div className="form-alert alert-success">
                  <span className="alert-icon">✓</span>
                  <p>{formState.message}</p>
                </div>
              )}

              {formState.status === 'error' && (
                <div className="form-alert alert-error">
                  <span className="alert-icon">⚠</span>
                  <p>{formState.message}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row two-col">
                  {/* Full Name */}
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="form-input"
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Email Address */}
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="form-input"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row two-col">
                  {/* Company / Organization */}
                  <div className="form-group">
                    <label htmlFor="company" className="form-label">Company / Organization (Optional)</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      className="form-input"
                      placeholder="e.g. Acme Corp"
                      value={formData.company}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Subject */}
                  <div className="form-group">
                    <label htmlFor="subject" className="form-label">Subject *</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      className="form-input"
                      placeholder="e.g. Full Stack Developer Role"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  {/* Inquiry Type */}
                  <div className="form-group">
                    <label htmlFor="project_type" className="form-label">Inquiry Type</label>
                    <select
                      id="project_type"
                      name="project_type"
                      className="form-select"
                      value={formData.project_type}
                      onChange={handleChange}
                    >
                      <option value="Job Opportunity">Job Opportunity</option>
                      <option value="Business Website">Business Website</option>
                      <option value="E-Commerce Website">E-Commerce Website</option>
                      <option value="NGO Website">NGO Website</option>
                      <option value="Portfolio Website">Portfolio Website</option>
                      <option value="Custom Web Application">Custom Web Application</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    className="form-textarea"
                    placeholder="Tell me about your project, timeline, and requirements..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn btn-primary submit-btn w-full"
                  disabled={formState.status === 'loading'}
                >
                  {formState.status === 'loading' ? (
                    <>
                      <span className="spinner" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <line x1="22" y1="2" x2="11" y2="13"/>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Extra FAQ Accordions Section */}
        <div className="contact-faq-wrapper">
          <div className="section-header align-center">
            <span className="section-subtitle">// FREQUENTLY ASKED QUESTIONS</span>
            <h3 className="faq-main-title">Got Questions?</h3>
          </div>

          <div className="faq-accordion-list">
            {faqData.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div 
                  key={item.q} 
                  className={`faq-item glass-panel ${isOpen ? 'faq-open' : ''}`}
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                >
                  <div className="faq-question-row">
                    <h4 className="faq-question">{item.q}</h4>
                    <span className="faq-toggle-icon">{isOpen ? '−' : '+'}</span>
                  </div>
                  {isOpen && (
                    <p className="faq-answer">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
