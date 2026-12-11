import React from 'react';
import './ProjectCard.css';

function ProjectCard({ title, icon, techStack, highlights }) {
  return (
    <div data-aos="fade-up" className="project-detail-card">
      <div className="project-card-header">
        <div className="project-icon-box">
          <i className={icon}></i>
        </div>
        <h3 className="project-card-title mb-0">{title}</h3>
      </div>

      <div className="d-flex flex-wrap gap-2 mb-3">
        {techStack.map((tech, index) => (
          <span key={index} className="tech-pill">
            {tech}
          </span>
        ))}
      </div>

      <ul className="detail-list">
        {highlights.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ProjectCard;
