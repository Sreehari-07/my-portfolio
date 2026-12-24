import React, { useState } from 'react';
import './Projects.css';

const projectsStats = [
  { val: '4+', label: 'Major Projects' },
  { val: '3', label: 'Client Projects' },
  { val: '1', label: 'Live Website' },
  { val: 'Full Stack', label: 'React + Django' }
];

const projectsData = [
  {
    id: 'obitra-overseas',
    title: 'Obitra Overseas',
    category: 'Freelance Client Project',
    status: 'Live',
    statusColor: '#10b981',
    badge: 'First Freelance Project',
    description: 'A full-stack overseas education consultancy platform developed for a real client. The website helps students explore overseas education opportunities, request consultations, upload resumes, and connect with the consultancy through a modern, responsive interface.',
    expectedLaunch: null,
    tech: ['Python', 'Django', 'MySQL', 'Bootstrap', 'JavaScript', 'REST API'],
    features: ['Dynamic CMS', 'Consultation Booking', 'Resume Upload', 'Automated Email Notifications', 'Admin Dashboard', 'Responsive Design'],
    liveUrl: 'https://www.obitraoverseas.in/',
    buttonText: 'Visit Website',
    showcaseType: null,
    imagePlaceholder: (
      <svg width="100%" height="100%" viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="500" rx="12" fill="#0f172a"/>
        <path d="M0 0h800v40H0z" fill="#1e293b"/>
        <circle cx="24" cy="20" r="6" fill="#ef4444"/>
        <circle cx="44" cy="20" r="6" fill="#f59e0b"/>
        <circle cx="64" cy="20" r="6" fill="#10b981"/>
        <rect x="100" y="10" width="600" height="20" rx="4" fill="#0f172a"/>
        <text x="400" y="24" fill="#64748b" fontSize="12" textAnchor="middle" fontFamily="monospace">https://www.obitraoverseas.in/</text>
        {/* Mock Content */}
        <text x="50" y="120" fill="#38bdf8" fontSize="32" fontWeight="bold" fontFamily="sans-serif">OBITRA OVERSEAS</text>
        <text x="50" y="160" fill="#94a3b8" fontSize="18" fontFamily="sans-serif">Global Education Consultancy &amp; Student Admissions</text>
        <rect x="50" y="200" width="220" height="140" rx="8" fill="#1e293b" stroke="#334155"/>
        <rect x="290" y="200" width="220" height="140" rx="8" fill="#1e293b" stroke="#334155"/>
        <rect x="530" y="200" width="220" height="140" rx="8" fill="#1e293b" stroke="#334155"/>
        <rect x="50" y="370" width="160" height="45" rx="22" fill="url(#grad1)"/>
        <text x="130" y="398" fill="#ffffff" fontSize="14" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">Explore Programs</text>
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8"/>
            <stop offset="100%" stopColor="#6366f1"/>
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'zond',
    title: 'Zond',
    category: 'Modern E-Commerce Platform',
    status: 'In Development',
    statusColor: '#f59e0b',
    badge: 'Launching Soon',
    description: 'A modern full-stack e-commerce platform currently in the final stage of development. Built using React on the frontend and Django on the backend with a scalable architecture. Features include authentication, shopping cart, inventory management, product variants, dynamic product images, order management, and an admin dashboard.',
    expectedLaunch: 'Within the next few weeks',
    tech: ['React', 'JavaScript', 'Vite', 'CSS', 'Python', 'Django', 'REST API', 'MySQL'],
    features: ['Product Variants', 'Dynamic Product Images', 'Authentication', 'Shopping Cart', 'Inventory Management', 'Admin Dashboard', 'Order Management', 'Responsive Design', 'Search & Filtering'],
    liveUrl: null,
    buttonText: 'Coming Soon',
    showcaseType: null,
    imagePlaceholder: (
      <svg width="100%" height="100%" viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="500" rx="12" fill="#090d16"/>
        <path d="M0 0h800v40H0z" fill="#161b2e"/>
        <circle cx="24" cy="20" r="6" fill="#ef4444"/>
        <circle cx="44" cy="20" r="6" fill="#f59e0b"/>
        <circle cx="64" cy="20" r="6" fill="#10b981"/>
        <rect x="100" y="10" width="600" height="20" rx="4" fill="#090d16"/>
        <text x="400" y="24" fill="#64748b" fontSize="12" textAnchor="middle" fontFamily="monospace">localhost:5173/zond-store</text>
        {/* Mock Content */}
        <text x="50" y="110" fill="#ffffff" fontSize="36" fontWeight="bold" fontFamily="sans-serif">ZOND <tspan fill="#a855f7">STORE</tspan></text>
        <rect x="50" y="140" width="160" height="200" rx="10" fill="#161b2e" stroke="#334155"/>
        <rect x="230" y="140" width="160" height="200" rx="10" fill="#161b2e" stroke="#334155"/>
        <rect x="410" y="140" width="160" height="200" rx="10" fill="#161b2e" stroke="#334155"/>
        <rect x="590" y="140" width="160" height="200" rx="10" fill="#161b2e" stroke="#334155"/>
        <rect x="50" y="370" width="700" height="70" rx="10" fill="url(#grad2)"/>
        <text x="400" y="412" fill="#ffffff" fontSize="18" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">⚡ Full Stack React 19 + Django REST API</text>
        <defs>
          <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8"/>
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.8"/>
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'ecor-foundation-web',
    title: 'ECOR Foundation',
    category: 'NGO Website',
    status: 'In Development',
    statusColor: '#f59e0b',
    badge: 'Client Project',
    description: "A modern website developed for the ECOR Foundation, an Indian NGO focused on sustainability, education, environmental protection, and community empowerment. The website showcases the organization's mission, programs, campaigns, events, publications, gallery, volunteer opportunities, and contact information while providing an engaging digital presence. The frontend is built with React and Vite, while Django powers the backend and content management.",
    expectedLaunch: 'Within the next few weeks',
    tech: ['React', 'JavaScript', 'Vite', 'CSS', 'Python', 'Django', 'REST API'],
    features: ['Dynamic CMS', 'Programs', 'Campaigns', 'Events', 'Gallery', 'Volunteer Registration', 'Contact Forms', 'Responsive Design', 'SEO Friendly'],
    liveUrl: null,
    buttonText: 'Coming Soon',
    showcaseType: null,
    imagePlaceholder: (
      <svg width="100%" height="100%" viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="500" rx="12" fill="#0a0f1d"/>
        <path d="M0 0h800v40H0z" fill="#171e33"/>
        <circle cx="24" cy="20" r="6" fill="#ef4444"/>
        <circle cx="44" cy="20" r="6" fill="#f59e0b"/>
        <circle cx="64" cy="20" r="6" fill="#10b981"/>
        <rect x="100" y="10" width="600" height="20" rx="4" fill="#0a0f1d"/>
        <text x="400" y="24" fill="#64748b" fontSize="12" textAnchor="middle" fontFamily="monospace">https://ecorfoundation.org</text>
        {/* Mock Content */}
        <text x="50" y="120" fill="#34d399" fontSize="32" fontWeight="bold" fontFamily="sans-serif">ECOR FOUNDATION</text>
        <text x="50" y="160" fill="#94a3b8" fontSize="18" fontFamily="sans-serif">Empowering Communities &amp; Environmental Sustainability</text>
        <rect x="50" y="200" width="340" height="150" rx="10" fill="#171e33" stroke="#334155"/>
        <rect x="410" y="200" width="340" height="150" rx="10" fill="#171e33" stroke="#334155"/>
        <rect x="50" y="380" width="180" height="45" rx="22" fill="#34d399"/>
        <text x="140" y="408" fill="#090d16" fontSize="14" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">Join Volunteer</text>
      </svg>
    )
  },
  {
    id: 'advocate-pro-bot',
    title: 'Advocate Pro Bot',
    category: 'AI Legal Assistant',
    status: 'Completed',
    statusColor: '#38bdf8',
    badge: 'Major Academic Project',
    description: 'An AI-powered legal chatbot developed as my final-year B.Tech project. The application integrates OpenAI APIs with Django to provide conversational legal assistance, advocate directory, legal Q&A, voice interaction, authentication, and chat history. The project is completed and fully functional in the development environment. Public deployment is currently unavailable because it depends on paid OpenAI API usage and cloud hosting resources. The project is showcased through screenshots and detailed documentation.',
    expectedLaunch: null,
    tech: ['Python', 'Django', 'OpenAI API', 'MySQL', 'JavaScript', 'REST API'],
    features: ['AI Chatbot', 'Voice Interaction', 'Authentication', 'Legal Q&A', 'Dark Mode', 'Advocate Directory', 'Chat History'],
    liveUrl: null,
    buttonText: null,
    showcaseType: 'advocate-bot',
    imagePlaceholder: (
      <svg width="100%" height="100%" viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="500" rx="12" fill="#090d16"/>
        <path d="M0 0h800v40H0z" fill="#161b2e"/>
        <circle cx="24" cy="20" r="6" fill="#ef4444"/>
        <circle cx="44" cy="20" r="6" fill="#f59e0b"/>
        <circle cx="64" cy="20" r="6" fill="#10b981"/>
        <rect x="100" y="10" width="600" height="20" rx="4" fill="#090d16"/>
        <text x="400" y="24" fill="#64748b" fontSize="12" textAnchor="middle" fontFamily="monospace">advocate-pro-bot.ai</text>
        {/* Mock Content */}
        <text x="50" y="110" fill="#38bdf8" fontSize="32" fontWeight="bold" fontFamily="sans-serif">ADVOCATE PRO BOT 🤖</text>
        <rect x="50" y="140" width="450" height="60" rx="10" fill="#161b2e"/>
        <text x="70" y="176" fill="#cbd5e1" fontSize="14" fontFamily="sans-serif">User: What are consumer rights regarding product defects?</text>
        <rect x="250" y="220" width="500" height="90" rx="10" fill="url(#grad3)"/>
        <text x="270" y="255" fill="#ffffff" fontSize="14" fontFamily="sans-serif">AI Bot: Under the Consumer Protection Act, buyers are entitled</text>
        <text x="270" y="285" fill="#ffffff" fontSize="14" fontFamily="sans-serif">to replacement, refund, or legal compensation...</text>
        <defs>
          <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.3"/>
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.3"/>
          </linearGradient>
        </defs>
      </svg>
    )
  }
];

export default function Projects() {
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [screenshotsModalOpen, setScreenshotsModalOpen] = useState(false);

  const handleScrollToContact = (e) => {
    e.preventDefault();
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
    <section id="projects" className="section projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">// PROJECTS</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-description">
            A showcase of real-world applications, client projects, and modern full-stack development.
          </p>
        </div>

        {/* Statistics Bar */}
        <div className="projects-stats-bar glass-panel">
          {projectsStats.map((stat, i) => (
            <React.Fragment key={stat.label}>
              <div className="stat-box">
                <span className="stat-value gradient-text">{stat.val}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
              {i < projectsStats.length - 1 && <div className="stat-divider" />}
            </React.Fragment>
          ))}
        </div>

        {/* Projects Showcase List (Alternating Case Studies) */}
        <div className="projects-list">
          {projectsData.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={project.id} 
                className={`project-case-study ${isEven ? 'layout-normal' : 'layout-reverse'}`}
              >
                {/* Visual / Screenshot Box */}
                <div className="project-visual-col">
                  <div className="project-frame glass-panel">
                    <div className="frame-overlay" />
                    {project.imagePlaceholder}
                  </div>
                </div>

                {/* Project Info Column */}
                <div className="project-info-col">
                  <div className="project-header-badges">
                    <span className="project-category">{project.category}</span>
                    <span 
                      className="project-status"
                      style={{ color: project.statusColor, borderColor: `${project.statusColor}40`, backgroundColor: `${project.statusColor}12` }}
                    >
                      <span className="status-ping-dot" style={{ backgroundColor: project.statusColor }} />
                      {project.status}
                    </span>
                    <span className="project-badge-pill">{project.badge}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  {project.expectedLaunch && (
                    <div className="launch-notice">
                      <span className="notice-icon">🚀</span>
                      <span>Expected Launch: <strong>{project.expectedLaunch}</strong></span>
                    </div>
                  )}

                  {/* Feature Highlights */}
                  <div className="project-features-box">
                    <h4 className="features-title">Core Features:</h4>
                    <div className="features-chips">
                      {project.features.map((feat) => (
                        <span key={feat} className="feature-chip">✓ {feat}</span>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="project-tech-tags">
                    {project.tech.map((t) => (
                      <span key={t} className="tech-pill">{t}</span>
                    ))}
                  </div>

                  {/* Action Buttons Group */}
                  <div className="project-actions">
                    {project.liveUrl && (
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="btn btn-primary project-btn"
                      >
                        <span>{project.buttonText || 'Visit Website'}</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <line x1="7" y1="17" x2="17" y2="7"></line>
                          <polyline points="7 7 17 7 17 17"></polyline>
                        </svg>
                      </a>
                    )}

                    {!project.liveUrl && project.buttonText && (
                      <button 
                        type="button"
                        className="btn btn-secondary project-btn preview-btn"
                        onClick={handleScrollToContact}
                      >
                        <span>{project.buttonText}</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <circle cx="12" cy="12" r="10"/>
                          <polygon points="10 8 16 12 10 16 10 8"/>
                        </svg>
                      </button>
                    )}

                    {project.showcaseType === 'advocate-bot' && (
                      <>
                        <button
                          type="button"
                          className="btn btn-secondary project-btn"
                          onClick={() => setDetailsModalOpen(true)}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                            <line x1="16" y1="13" x2="8" y2="13"></line>
                            <line x1="16" y1="17" x2="8" y2="17"></line>
                          </svg>
                          <span>View Project Details</span>
                        </button>

                        <button
                          type="button"
                          className="btn btn-secondary project-btn"
                          onClick={() => setScreenshotsModalOpen(true)}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                            <circle cx="8.5" cy="8.5" r="1.5"/>
                            <polyline points="21 15 16 10 5 21"/>
                          </svg>
                          <span>View Screenshots</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call To Action Banner */}
        <div className="projects-cta-wrapper glass-panel">
          <div className="cta-content">
            <h3 className="cta-heading">Let's Build Something Amazing Together</h3>
            <p className="cta-text">
              I'm actively looking for full-time Full Stack Web Developer roles where I can contribute using React, Django, REST APIs, and MySQL.
            </p>
            <div className="cta-buttons">
              <a href="#contact" className="btn btn-primary cta-btn" onClick={handleScrollToContact}>
                <span>Contact Me</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Advocate Pro Bot - View Project Details Modal */}
      {detailsModalOpen && (
        <div className="demo-modal-overlay" onClick={() => setDetailsModalOpen(false)}>
          <div className="demo-modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
            <button 
              type="button" 
              className="modal-close-btn" 
              onClick={() => setDetailsModalOpen(false)}
              aria-label="Close modal"
            >
              ✕
            </button>
            <span className="section-subtitle">// CASE STUDY DOCUMENTATION</span>
            <h3 style={{ color: '#ffffff', fontSize: '1.5rem', marginBottom: '0.75rem', marginTop: '0.5rem' }}>Advocate Pro Bot - Technical Architecture</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: 1.6, fontSize: '0.95rem' }}>
              The project is completed and fully functional in the development environment. Public deployment is currently unavailable because it depends on paid OpenAI API usage and cloud hosting resources. The project is showcased through screenshots and detailed documentation.
            </p>
            <div className="modal-highlights">
              <h4>System Capabilities &amp; Stack:</h4>
              <ul>
                <li><strong>OpenAI GPT Integration</strong>: Customized legal prompt engineering for statutory inquiries.</li>
                <li><strong>Django REST Backend</strong>: Custom JWT authentication &amp; chat history endpoints.</li>
                <li><strong>Advocate Directory</strong>: Searchable legal counsel database with contact info.</li>
                <li><strong>Voice Interaction</strong>: Speech-to-text input parsing for user queries.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Advocate Pro Bot - View Screenshots Modal */}
      {screenshotsModalOpen && (
        <div className="demo-modal-overlay" onClick={() => setScreenshotsModalOpen(false)}>
          <div className="demo-modal-content glass-panel" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '750px' }}>
            <button 
              type="button" 
              className="modal-close-btn" 
              onClick={() => setScreenshotsModalOpen(false)}
              aria-label="Close modal"
            >
              ✕
            </button>
            <span className="section-subtitle">// SCREENSHOT GALLERY</span>
            <h3 style={{ color: '#ffffff', fontSize: '1.5rem', marginBottom: '0.75rem', marginTop: '0.5rem' }}>Advocate Pro Bot - Interface Previews</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: 1.6, fontSize: '0.95rem' }}>
              Development environment screenshots demonstrating AI Chat interface, dark mode legal Q&amp;A, and advocate directory.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
              <div style={{ background: '#090d16', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '1.5rem', textAlign: 'center' }}>
                <span style={{ fontSize: '2.5rem', display: 'block' }}>💬</span>
                <p style={{ color: '#ffffff', fontSize: '0.9rem', fontWeight: '600', marginTop: '0.5rem' }}>AI Chatbot Interface</p>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Real-time Legal Q&amp;A</span>
              </div>

              <div style={{ background: '#090d16', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '1.5rem', textAlign: 'center' }}>
                <span style={{ fontSize: '2.5rem', display: 'block' }}>⚖️</span>
                <p style={{ color: '#ffffff', fontSize: '0.9rem', fontWeight: '600', marginTop: '0.5rem' }}>Advocate Directory</p>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Search &amp; Profile Filters</span>
              </div>

              <div style={{ background: '#090d16', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '1.5rem', textAlign: 'center' }}>
                <span style={{ fontSize: '2.5rem', display: 'block' }}>🎙️</span>
                <p style={{ color: '#ffffff', fontSize: '0.9rem', fontWeight: '600', marginTop: '0.5rem' }}>Voice Interaction</p>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Speech Input Module</span>
              </div>

              <div style={{ background: '#090d16', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '1.5rem', textAlign: 'center' }}>
                <span style={{ fontSize: '2.5rem', display: 'block' }}>📜</span>
                <p style={{ color: '#ffffff', fontSize: '0.9rem', fontWeight: '600', marginTop: '0.5rem' }}>Chat History Log</p>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Saved Session Records</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
