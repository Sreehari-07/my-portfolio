import React from 'react';
import './Hero.css';

export default function Hero() {
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const navHeight = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="hero-section">
      {/* Background Animated Gradient Orbs & Grid */}
      <div className="hero-bg-overlay">
        <div className="hero-grid-pattern" />
        <div className="hero-orb orb-1" />
        <div className="hero-orb orb-2" />
        <div className="hero-orb orb-3" />
      </div>

      <div className="container hero-container">
        {/* Left Content Column */}
        <div className="hero-content">
          {/* Availability Status Badge */}
          <div className="hero-badge-wrapper animate-fade-in">
            <span className="hero-status-badge">
              <span className="status-dot" />
              Available for Full-Time Opportunities
            </span>
          </div>

          {/* Main Greeting & Name */}
          <div className="hero-heading-group animate-fade-in-up">
            <span className="hero-greeting">// Hello, I'm</span>
            <h1 className="hero-name">Sreehari Sivan</h1>
            <h2 className="hero-title">
              Full Stack <span className="gradient-text">Web Developer</span>
            </h2>
          </div>

          {/* Short Bio Description */}
          <p className="hero-description animate-fade-in-up delay-1">
            Computer Science graduate passionate about building scalable web applications using{' '}
            <strong className="tech-highlight">React</strong>, <strong className="tech-highlight">Django</strong>,{' '}
            <strong className="tech-highlight">REST APIs</strong>, and <strong className="tech-highlight">MySQL</strong>. 
            I enjoy transforming ideas into fast, responsive, and user-friendly digital experiences.
          </p>

          {/* Call-to-Action Buttons */}
          <div className="hero-buttons animate-fade-in-up delay-2">
            {/* Primary Button */}
            <a 
              href="#projects" 
              className="btn btn-primary hero-btn"
              onClick={(e) => handleScrollTo(e, 'projects')}
            >
              <span>View Projects</span>
              <svg 
                width="18" 
                height="18" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>

          {/* Quick Metrics Bar */}
          <div className="hero-metrics animate-fade-in-up delay-3">
            <div className="metric-item">
              <span className="metric-val">100%</span>
              <span className="metric-lbl">Responsive UI</span>
            </div>
            <div className="metric-divider" />
            <div className="metric-item">
              <span className="metric-val">Full Stack</span>
              <span className="metric-lbl">React + Django</span>
            </div>
            <div className="metric-divider" />
            <div className="metric-item">
              <span className="metric-val">Clean Architecture</span>
              <span className="metric-lbl">REST APIs & DB</span>
            </div>
          </div>
        </div>

        {/* Right Side Column: Premium Developer Profile Card */}
        <div className="hero-visual animate-fade-in delay-2">
          <div className="dev-card-wrapper">
            {/* Outer Glow Backdrop */}
            <div className="dev-card-glow" />

            <div className="dev-card">
              {/* Card Header (Mac IDE dots) */}
              <div className="dev-card-header">
                <div className="window-dots">
                  <span className="dot dot-red" />
                  <span className="dot dot-yellow" />
                  <span className="dot dot-green" />
                </div>
                <span className="window-title">developer_profile.config.js</span>
                <span className="window-badge">v2.4</span>
              </div>

              {/* Code Snippet Box */}
              <div className="dev-card-code">
                <div className="code-line">
                  <span className="code-keyword">const</span>{' '}
                  <span className="code-variable">developer</span> = &#123;
                </div>
                <div className="code-line indent-1">
                  <span className="code-property">name:</span>{' '}
                  <span className="code-string">'Sreehari Sivan'</span>,
                </div>
                <div className="code-line indent-1">
                  <span className="code-property">role:</span>{' '}
                  <span className="code-string">'Full Stack Developer'</span>,
                </div>
                <div className="code-line indent-1">
                  <span className="code-property">degree:</span>{' '}
                  <span className="code-string">'Computer Science'</span>,
                </div>
                <div className="code-line indent-1">
                  <span className="code-property">status:</span>{' '}
                  <span className="code-string">'Ready to Build'</span>
                </div>
                <div className="code-line">&#125;;</div>
              </div>

              {/* Tech Stack Grid Badges */}
              <div className="dev-card-tech-section">
                <div className="tech-section-title">// Core Stack</div>
                <div className="tech-badge-grid">
                  {/* React */}
                  <div className="tech-badge badge-react">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="2" fill="currentColor"/>
                      <ellipse cx="12" cy="12" rx="10" ry="4.5"/>
                      <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)"/>
                      <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)"/>
                    </svg>
                    <span>React</span>
                  </div>

                  {/* Django */}
                  <div className="tech-badge badge-django">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                    </svg>
                    <span>Django</span>
                  </div>

                  {/* JavaScript */}
                  <div className="tech-badge badge-js">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2"/>
                      <path d="M16 8v8M12 12v4"/>
                    </svg>
                    <span>JavaScript</span>
                  </div>

                  {/* Python */}
                  <div className="tech-badge badge-python">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2C6.5 2 6 4 6 6v2h6v2H6a4 4 0 0 0-4 4v4a4 4 0 0 0 4 4h2v-2a2 2 0 0 1 2-2h6a2 2 0 0 0 2-2v-4c0-2-2-4-6-4h-2V6c0-2 2-4 6-4z"/>
                    </svg>
                    <span>Python</span>
                  </div>

                  {/* REST API */}
                  <div className="tech-badge badge-api">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                    </svg>
                    <span>REST API</span>
                  </div>

                  {/* MySQL */}
                  <div className="tech-badge badge-mysql">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <ellipse cx="12" cy="5" rx="9" ry="3"/>
                      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
                      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
                    </svg>
                    <span>MySQL</span>
                  </div>
                </div>
              </div>

              {/* Card Footer Live Pulse */}
              <div className="dev-card-footer">
                <span className="pulse-indicator">
                  <span className="pulse-ping" />
                  <span className="pulse-dot" />
                </span>
                <span className="footer-status-text">High-Performance Clean Code</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <div className="scroll-down-indicator">
        <a 
          href="#about" 
          onClick={(e) => handleScrollTo(e, 'about')}
          aria-label="Scroll down to About Section"
          className="scroll-link"
        >
          <div className="mouse-icon">
            <div className="mouse-wheel" />
          </div>
          <span className="scroll-text">Scroll Down</span>
        </a>
      </div>
    </section>
  );
}
