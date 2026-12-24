import React, { useState } from 'react';
import './Skills.css';

const skillCategories = [
  {
    id: 'frontend',
    category: 'Frontend',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="12 2 2 7 12 12 22 7 12 2"/>
        <polyline points="2 17 12 22 22 17"/>
        <polyline points="2 12 12 17 22 12"/>
      </svg>
    ),
    skills: [
      {
        name: 'React',
        desc: 'Component-driven UI library for building dynamic, interactive web applications.',
        color: '#38bdf8',
        icon: (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="2" fill="currentColor"/>
            <ellipse cx="12" cy="12" rx="10" ry="4.5"/>
            <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)"/>
            <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)"/>
          </svg>
        )
      },
      {
        name: 'JavaScript',
        desc: 'Core language for web logic, ES6+ standards, DOM manipulation & async APIs.',
        color: '#facc15',
        icon: (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="3"/>
            <path d="M16 8v8M12 12v4"/>
          </svg>
        )
      },
      {
        name: 'HTML5',
        desc: 'Semantic structure foundation for accessible, SEO-friendly web standards.',
        color: '#f97316',
        icon: (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 3l1.7 17L12 22l6.3-2L20 3H4z"/>
            <path d="M16.5 7.5H7.5l.5 4.5h8l-.6 6L12 19l-3.4-1-.2-2"/>
          </svg>
        )
      },
      {
        name: 'CSS3',
        desc: 'Modern layout systems, Flexbox, CSS Grid, Glassmorphism & keyframe animations.',
        color: '#38bdf8',
        icon: (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 3l1.7 17L12 22l6.3-2L20 3H4z"/>
            <path d="M7 7.5h10l-1 9.5-4 1.2-4-1.2-.3-3.5h2.2l.1 1.5 2 .6 2-.6.3-3H7.5"/>
          </svg>
        )
      }
    ]
  },
  {
    id: 'backend',
    category: 'Backend',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="8" rx="2"/>
        <rect x="2" y="14" width="20" height="8" rx="2"/>
        <line x1="6" y1="6" x2="6.01" y2="6"/>
        <line x1="6" y1="18" x2="6.01" y2="18"/>
      </svg>
    ),
    skills: [
      {
        name: 'Python',
        desc: 'Versatile backend programming language for algorithms and application logic.',
        color: '#60a5fa',
        icon: (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2C6.5 2 6 4 6 6v2h6v2H6a4 4 0 0 0-4 4v4a4 4 0 0 0 4 4h2v-2a2 2 0 0 1 2-2h6a2 2 0 0 0 2-2v-4c0-2-2-4-6-4h-2V6c0-2 2-4 6-4z"/>
          </svg>
        )
      },
      {
        name: 'Django',
        desc: 'High-level Python web framework for rapid, secure, and clean web engineering.',
        color: '#34d399',
        icon: (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        )
      },
      {
        name: 'REST API',
        desc: 'Standardized HTTP endpoints, JSON serialization & CRUD service architecture.',
        color: '#c084fc',
        icon: (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
          </svg>
        )
      }
    ]
  },
  {
    id: 'database',
    category: 'Database',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    ),
    skills: [
      {
        name: 'MySQL',
        desc: 'Relational database management system for structured data & relational queries.',
        color: '#38bdf8',
        icon: (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <ellipse cx="12" cy="5" rx="9" ry="3"/>
            <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
          </svg>
        )
      },
      {
        name: 'SQLite',
        desc: 'Lightweight SQL database engine for rapid local development & prototyping.',
        color: '#a7f3d0',
        icon: (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="4" y="4" width="16" height="16" rx="2"/>
            <line x1="8" y1="9" x2="16" y2="9"/>
            <line x1="8" y1="13" x2="16" y2="13"/>
            <line x1="8" y1="17" x2="12" y2="17"/>
          </svg>
        )
      }
    ]
  },
  {
    id: 'tools',
    category: 'Tools & Platforms',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
      </svg>
    ),
    skills: [
      {
        name: 'Git',
        desc: 'Distributed version control system for tracking codebase changes & branches.',
        color: '#f97316',
        icon: (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="18" cy="18" r="3"/>
            <circle cx="6" cy="6" r="3"/>
            <circle cx="6" cy="18" r="3"/>
            <path d="M18 15V9a3 3 0 0 0-3-3H9"/>
            <line x1="6" y1="9" x2="6" y2="15"/>
          </svg>
        )
      },
      {
        name: 'GitHub',
        desc: 'Cloud repository hosting for version control, collaboration & pull requests.',
        color: '#cbd5e1',
        icon: (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
          </svg>
        )
      },
      {
        name: 'VS Code',
        desc: 'Primary code editor tailored for fast React & Web application development.',
        color: '#38bdf8',
        icon: (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M16.5 3L6 10l-4-3 14.5 14L22 17V7z"/>
            <path d="M16.5 21L6 14l-4 3"/>
          </svg>
        )
      },
      {
        name: 'PyCharm',
        desc: 'Dedicated Python IDE for debugging, virtual environments & Django projects.',
        color: '#f472b6',
        icon: (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <path d="M7 9h4M7 12h4M7 15h2"/>
          </svg>
        )
      },
      {
        name: 'Postman',
        desc: 'API platform for building, testing, and documenting RESTful web services.',
        color: '#fb923c',
        icon: (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M8 12h8M12 8l4 4-4 4"/>
          </svg>
        )
      }
    ]
  }
];

const whatIBringFeatures = [
  {
    title: 'Clean Code',
    desc: 'Writing maintainable, scalable, and well-structured applications following industry best practices.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="16 18 22 12 16 6"/>
        <polyline points="8 6 2 12 8 18"/>
      </svg>
    )
  },
  {
    title: 'Problem Solving',
    desc: 'Finding practical, efficient solutions to complex real-world technical and business challenges.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z"/>
        <line x1="9" y1="21" x2="15" y2="21"/>
      </svg>
    )
  },
  {
    title: 'Responsive Design',
    desc: 'Creating fluid websites and applications that deliver seamless experiences across all screen sizes.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    )
  },
  {
    title: 'Continuous Learning',
    desc: 'Constantly expanding tech stack knowledge and adopting modern development standards.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
      </svg>
    )
  }
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  // Filter skills based on tab filter
  const displayedCategories = activeTab === 'all' 
    ? skillCategories 
    : skillCategories.filter(cat => cat.id === activeTab);

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">// MY SKILLS</span>
          <h2 className="section-title">Technologies I Work With</h2>
          <p className="section-description">
            I enjoy building modern, scalable, and responsive web applications using today's most reliable technologies.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="skills-filter-tabs">
          <button 
            type="button"
            className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Skills
          </button>
          {skillCategories.map(cat => (
            <button
              key={cat.id}
              type="button"
              className={`tab-btn ${activeTab === cat.id ? 'active' : ''}`}
              onClick={() => setActiveTab(cat.id)}
            >
              <span className="tab-icon">{cat.icon}</span>
              <span>{cat.category}</span>
            </button>
          ))}
        </div>

        {/* Skills Categories Grid */}
        <div className="skills-categories-wrapper">
          {displayedCategories.map(cat => (
            <div key={cat.id} className="skills-category-group">
              <div className="category-header">
                <span className="category-icon">{cat.icon}</span>
                <h3 className="category-title">{cat.category}</h3>
                <span className="category-count">{cat.skills.length} Techs</span>
              </div>

              <div className="skills-cards-grid">
                {cat.skills.map(skill => (
                  <div 
                    key={skill.name} 
                    className="skill-card glass-panel"
                    style={{ '--tech-color': skill.color }}
                  >
                    <div className="skill-card-top">
                      <div className="skill-icon-wrapper" style={{ color: skill.color }}>
                        {skill.icon}
                      </div>
                      <span className="skill-badge-dot" style={{ backgroundColor: skill.color }} />
                    </div>

                    <h4 className="skill-name">{skill.name}</h4>
                    <p className="skill-desc">{skill.desc}</p>
                    
                    <div className="skill-card-glow" style={{ background: `radial-gradient(circle, ${skill.color}25 0%, transparent 70%)` }} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Section: What I Bring */}
        <div className="what-i-bring-section">
          <div className="section-header align-center">
            <span className="section-subtitle">// VALUE ADDITION</span>
            <h3 className="what-i-bring-title">What I Bring</h3>
            <p className="section-description">
              Core principles and engineering values that shape every project I build.
            </p>
          </div>

          <div className="bring-cards-grid">
            {whatIBringFeatures.map(item => (
              <div key={item.title} className="bring-card glass-panel">
                <div className="bring-icon-box">
                  {item.icon}
                </div>
                <h4 className="bring-card-title">{item.title}</h4>
                <p className="bring-card-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
