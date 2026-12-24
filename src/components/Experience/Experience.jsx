import React from 'react';
import './Experience.css';

const experiencesList = [
  {
    id: 'freelance',
    role: 'Freelance Full Stack Web Developer',
    company: 'Self-Employed',
    period: '2025 – Present',
    location: 'Remote / India',
    badge: 'Current Role',
    description: 'Develop custom websites and web applications for clients using modern frontend and backend technologies.',
    responsibilities: [
      'Designed and developed responsive websites.',
      'Built reusable frontend components using React.',
      'Developed Django backend functionality.',
      'Worked directly with clients to understand requirements.',
      'Deployed and maintained production websites.',
      'Optimized website performance and responsiveness.'
    ],
    tech: ['React', 'JavaScript', 'Python', 'Django', 'HTML', 'CSS', 'MySQL', 'Git'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    )
  },
  {
    id: 'ecor-foundation',
    role: 'Technical Officer (Volunteer)',
    company: 'ECOR Foundation',
    period: 'July 2025 – December 2026',
    location: 'Kerala, India',
    badge: 'Volunteer Leadership',
    description: "Serve as a volunteer Technical Officer supporting the foundation's digital initiatives and technical operations.",
    responsibilities: [
      'Assisted with website development and maintenance.',
      'Supported digital transformation initiatives.',
      'Collaborated with volunteers on technical projects.',
      'Improved online presence and technical workflows.',
      'Assisted in planning and implementing web solutions.'
    ],
    tech: ['React', 'Django', 'Python', 'JavaScript', 'Git'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
    )
  },
  {
    id: 'inmakes-intern',
    role: 'Python Full Stack Intern',
    company: 'Inmakes Infotech Pvt Ltd',
    period: 'June 2023 – September 2023',
    location: 'Kochi, Kerala',
    badge: 'Internship',
    description: 'Hands-on full stack development building robust web applications with Django and REST APIs.',
    responsibilities: [
      'Developed responsive web applications using Python and Django.',
      'Designed and integrated RESTful APIs.',
      'Collaborated with development teams.',
      'Worked with MySQL databases.',
      'Performed testing and debugging.',
      'Followed clean coding standards.'
    ],
    tech: ['Python', 'Django', 'REST API', 'MySQL', 'Git'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
      </svg>
    )
  }
];

const educationData = {
  institution: 'APJ Abdul Kalam Technological University',
  degree: 'Bachelor of Technology',
  field: 'Computer Science Engineering',
  period: '2020 – 2024',
  cgpa: '7.21',
  location: 'Kerala, India'
};

const certifications = [
  {
    title: 'Cybersecurity Job Simulation',
    org: 'Deloitte (Forage)',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    )
  },
  {
    title: 'Cybersecurity Analyst',
    org: 'TCS (Forage)',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    )
  },
  {
    title: 'Generative AI',
    org: 'Microsoft & LinkedIn',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
        <polyline points="7.5 4.21 12 6.81 16.5 4.21"/>
        <polyline points="7.5 19.79 7.5 14.6 3 12"/>
        <polyline points="21 12 16.5 14.6 16.5 19.79"/>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
        <line x1="12" y1="22.08" x2="12" y2="12"/>
      </svg>
    )
  },
  {
    title: 'Java Programming',
    org: 'Self Learning',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="16 18 22 12 16 6"/>
        <polyline points="8 6 2 12 8 18"/>
      </svg>
    )
  },
  {
    title: 'React.js',
    org: 'Hands-on Learning',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="2" fill="currentColor"/>
        <ellipse cx="12" cy="12" rx="10" ry="4.5"/>
        <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)"/>
        <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)"/>
      </svg>
    )
  },
  {
    title: 'JavaScript',
    org: 'Hands-on Learning',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <path d="M16 8v8M12 12v4"/>
      </svg>
    )
  }
];

const exploringTopics = [
  'React Ecosystem',
  'Modern JavaScript',
  'UI/UX Design',
  'REST APIs',
  'Performance Optimization',
  'Responsive Design',
  'AI-Assisted Development'
];

export default function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">// EXPERIENCE</span>
          <h2 className="section-title">Professional Journey</h2>
          <p className="section-description">
            A timeline of my internship, freelance work, volunteer experience, and continuous growth as a Full Stack Developer.
          </p>
        </div>

        {/* Work Experience Vertical Timeline */}
        <div className="experience-timeline">
          <div className="timeline-center-line" />

          {experiencesList.map((item, idx) => (
            <div key={item.id} className={`timeline-item ${idx % 2 === 0 ? 'left' : 'right'}`}>
              <div className="timeline-marker">
                <div className="marker-icon">{item.icon}</div>
              </div>

              <div className="timeline-card glass-panel">
                <div className="timeline-card-header">
                  <div className="timeline-meta">
                    <span className="period-badge">{item.period}</span>
                    <span className="type-badge">{item.badge}</span>
                  </div>
                  <h3 className="role-title">{item.role}</h3>
                  <h4 className="company-name">
                    {item.company} <span className="location-text">• {item.location}</span>
                  </h4>
                </div>

                <p className="role-description">{item.description}</p>

                <div className="responsibilities-box">
                  <h5 className="responsibilities-heading">Key Responsibilities:</h5>
                  <ul className="responsibilities-list">
                    {item.responsibilities.map((task, i) => (
                      <li key={i}>
                        <span className="bullet-arrow">▹</span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="tech-tags">
                  {item.tech.map((t) => (
                    <span key={t} className="tech-pill">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Education Section Timeline Card */}
        <div className="education-timeline-wrapper">
          <div className="section-header align-center">
            <span className="section-subtitle">// EDUCATION</span>
            <h3 className="sub-heading-title">Academic Foundation</h3>
          </div>

          <div className="education-card glass-panel">
            <div className="edu-icon-box">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                <path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
            </div>

            <div className="edu-content">
              <div className="edu-meta">
                <span className="period-badge">{educationData.period}</span>
                <span className="cgpa-badge">CGPA: {educationData.cgpa}</span>
              </div>
              <h3 className="degree-title">{educationData.degree}</h3>
              <h4 className="field-title">{educationData.field}</h4>
              <p className="institution-name">
                {educationData.institution} <span className="location-text">• {educationData.location}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="certifications-wrapper">
          <div className="section-header align-center">
            <span className="section-subtitle">// CREDENTIALS</span>
            <h3 className="sub-heading-title">Certifications &amp; Training</h3>
          </div>

          <div className="certifications-grid">
            {certifications.map((cert) => (
              <div key={cert.title} className="cert-card glass-panel">
                <div className="cert-icon-box">
                  {cert.icon}
                </div>
                <div className="cert-info">
                  <h4 className="cert-title">{cert.title}</h4>
                  <span className="cert-org">{cert.org}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Currently Exploring Section */}
        <div className="exploring-wrapper">
          <div className="section-header align-center">
            <span className="section-subtitle">// CONTINUOUS GROWTH</span>
            <h3 className="sub-heading-title">Currently Exploring</h3>
          </div>

          <div className="exploring-grid">
            {exploringTopics.map((topic) => (
              <div key={topic} className="exploring-card glass-panel">
                <span className="exploring-dot" />
                <span className="exploring-topic">{topic}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
