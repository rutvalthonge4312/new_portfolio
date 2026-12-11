import React from 'react';

const experiences = [
  {
    company: 'LTM',
    role: 'Software Engineer',
    duration: 'Dec 2025 – Present',
    tech: ['Java', 'Spring', 'Spring Boot', 'RESTful APIs', 'Git & GitHub', 'Jira'],
    highlights: [
      'Developed and maintained application features using Java Full Stack technologies in an enterprise application environment.',
      'Worked on backend development and RESTful API integration using Java, Spring, and Spring Boot.',
      'Developed and integrated REST APIs to enable communication between frontend and backend systems.',
      'Participated in requirement analysis, business logic implementation, debugging, testing, and application maintenance.',
      'Contributed to application module development and troubleshooting to ensure functionality and reliability.',
      'Collaborated with cross-functional teams to understand requirements and deliver assigned features within defined timelines.',
      'Used Git and GitHub for version control, code management, branching, and collaborative development.',
      'Utilized Jira for task tracking, sprint planning, issue management, and monitoring development activities.',
    ],
  },
  {
    company: 'Sarva Suvidhaen',
    role: 'Software Development Intern',
    duration: 'Dec 2023 – July 2025',
    tech: ['React.js', 'Flutter', 'Android', 'Python', 'Django REST Framework', 'REST APIs'],
    highlights: [
      'Developed web and mobile application features using React.js, Flutter, Android, and Python Django REST Framework.',
      'Led and coordinated technical activities for a 4-member development team, ensuring timely delivery of assigned tasks.',
      'Developed and integrated RESTful APIs using Python Django REST Framework for frontend and mobile applications.',
      'Handled backend development, API integration, database operations, debugging, and application testing.',
      'Implemented business logic and developed reusable frontend components to improve application maintainability.',
      'Collaborated with frontend and backend teams to troubleshoot issues and ensure smooth API integration.',
      'Participated in code reviews, bug fixing, performance improvements, and feature enhancements.',
      'Analyzed project requirements and contributed to technical discussions, development planning, and end-to-end feature implementation.',
    ],
  },
];

function Experince() {
  return (
    <section className="section-alt experience-section" id="exp">
      <div className="container">
        <h2 className="title-head text-center">
          Work <strong>Experience</strong>
        </h2>

        <div className="d-flex flex-column gap-4">
          {experiences.map((exp, index) => (
            <div key={index} data-aos="fade-up" className="experience-card">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2 mb-3">
                <div>
                  <h3 className="role-title mb-1">{exp.role}</h3>
                  <div className="company-name">
                    <i className="fas fa-building me-2"></i>
                    {exp.company}
                  </div>
                </div>
                <span className="duration-badge">
                  <i className="far fa-calendar-alt"></i>
                  {exp.duration}
                </span>
              </div>

              <div className="d-flex flex-wrap gap-2 mb-3">
                {exp.tech.map((item, techIndex) => (
                  <span key={techIndex} className="tech-pill">
                    {item}
                  </span>
                ))}
              </div>

              <ul className="detail-list">
                {exp.highlights.map((point, pointIndex) => (
                  <li key={pointIndex}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experince;
