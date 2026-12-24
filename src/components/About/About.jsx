import React from 'react';
import './About.css';

export default function About() {
  const quickFacts = [
    {
      title: 'Education',
      subtitle: 'Bachelor of Technology',
      detail: 'Computer Science',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
          <path d="M6 12v5c3 3 9 3 12 0v-5"/>
        </svg>
      )
    },
    {
      title: 'Experience',
      subtitle: 'Python Full Stack',
      detail: 'Internship Experience',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
        </svg>
      )
    },
    {
      title: 'Projects',
      subtitle: '5+ Web Applications',
      detail: 'Production & Full Stack',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2"/>
          <polyline points="2 17 12 22 22 17"/>
          <polyline points="2 12 12 17 22 12"/>
        </svg>
      )
    },
    {
      title: 'Current Focus',
      subtitle: 'React + Django',
      detail: 'Full Stack Systems',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
      )
    }
  ];

  const highlights = [
    { title: 'Clean Code', desc: 'Maintainable, modular & readable' },
    { title: 'Problem Solving', desc: 'Analytical approach to complex bugs' },
    { title: 'REST API Development', desc: 'Scalable backend endpoints & schema' },
    { title: 'Responsive Web Design', desc: 'Mobile-first & pixel-perfect UI' },
    { title: 'Continuous Learning', desc: 'Adapting to modern tech standards' },
    { title: 'Team Collaboration', desc: 'Code reviews & version control' },
  ];

  const whyWorkWithMe = [
    {
      title: 'Reliable Development',
      desc: 'Write clean, maintainable, and scalable code built to perform reliably as your user base grows.',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <polyline points="9 12 11 14 15 10"/>
        </svg>
      )
    },
    {
      title: 'Modern Technologies',
      desc: 'Build full-stack applications using React, Django, JavaScript, and REST APIs adhering to industry standards.',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
          <line x1="8" y1="21" x2="16" y2="21"/>
          <line x1="12" y1="17" x2="12" y2="21"/>
        </svg>
      )
    },
    {
      title: 'Client-Focused',
      desc: 'Develop custom solutions that prioritize intuitive usability, fast performance, and achieving core business goals.',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
          <line x1="9" y1="9" x2="9.01" y2="9"/>
          <line x1="15" y1="9" x2="15.01" y2="9"/>
        </svg>
      )
    }
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">// ABOUT ME</span>
          <h2 className="section-title">Who I Am</h2>
          <p className="section-description">
            A passionate Full Stack Developer focused on building scalable, modern, and user-friendly web applications.
          </p>
        </div>

        {/* 2-Column Main Profile & Story Grid */}
        <div className="about-grid">
          {/* Left Column: Developer Profile Card */}
          <div className="about-card-col">
            <div className="about-profile-card glass-panel">
              <div className="profile-card-header">
                <div className="profile-avatar">
                  <span className="avatar-code">&lt;SS&gt;</span>
                </div>
                <div className="profile-titles">
                  <h3 className="profile-name">Sreehari Sivan</h3>
                  <p className="profile-role">Full Stack Web Developer</p>
                </div>
              </div>

              <div className="profile-status-badge">
                <span className="status-dot-pulse" />
                <span>Open to Opportunities</span>
              </div>

              <div className="profile-details-list">
                <div className="detail-item">
                  <span className="detail-label">Location:</span>
                  <span className="detail-value">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                    Kerala, India
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Stack Experience:</span>
                  <span className="detail-value">Python, Django, React</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Education:</span>
                  <span className="detail-value">B.Tech Computer Science</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Narrative */}
          <div className="about-story-col">
            <div className="story-content">
              <h3 className="story-heading">
                Crafting Scalable Code &amp; Exceptional User Experiences
              </h3>
              <p className="story-text">
                I am a <strong>Computer Science graduate</strong> with hands-on experience developing scalable web applications using Python, Django, MySQL, JavaScript, and React.
              </p>
              <p className="story-text">
                Experienced in building end-to-end full-stack applications, robust REST APIs, secure user authentication systems, admin control dashboards, and mobile-responsive user interfaces.
              </p>
              <p className="story-text">
                I am passionate about writing clean, maintainable software and solving real-world business problems using modern web technologies. I continuously embrace new engineering tools and best practices to refine my craftsmanship.
              </p>

              <div className="story-tags">
                <span className="story-tag">#React</span>
                <span className="story-tag">#Django</span>
                <span className="story-tag">#REST_API</span>
                <span className="story-tag">#MySQL</span>
                <span className="story-tag">#JavaScript</span>
                <span className="story-tag">#Python</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Facts Info Cards */}
        <div className="quick-facts-wrapper">
          <h3 className="sub-heading-title">// Quick Facts</h3>
          <div className="quick-facts-grid">
            {quickFacts.map((fact) => (
              <div key={fact.title} className="fact-card glass-panel">
                <div className="fact-icon-box">{fact.icon}</div>
                <div className="fact-info">
                  <span className="fact-title">{fact.title}</span>
                  <h4 className="fact-subtitle">{fact.subtitle}</h4>
                  <span className="fact-detail">{fact.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Personal Highlights Grid */}
        <div className="highlights-wrapper">
          <h3 className="sub-heading-title">// Core Competencies &amp; Highlights</h3>
          <div className="highlights-grid">
            {highlights.map((item) => (
              <div key={item.title} className="highlight-card glass-panel">
                <div className="highlight-check">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <div className="highlight-text">
                  <h4 className="highlight-title">{item.title}</h4>
                  <p className="highlight-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Work With Me Section */}
        <div className="why-work-wrapper">
          <div className="why-work-header">
            <span className="section-subtitle">// VALUE PROPOSITION</span>
            <h3 className="why-work-title">Why Work With Me?</h3>
          </div>

          <div className="why-work-grid">
            {whyWorkWithMe.map((card) => (
              <div key={card.title} className="why-card glass-panel">
                <div className="why-icon">{card.icon}</div>
                <h4 className="why-card-title">{card.title}</h4>
                <p className="why-card-desc">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
