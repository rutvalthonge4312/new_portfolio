import React from 'react';
import 'boxicons/css/boxicons.min.css';

function SkillCard({ classNamePassed, headingContent, items }) {
  return (
    <div data-aos="fade-up" className="services-box">
      <div className="d-flex align-items-center gap-3 mb-3">
        <i
          className={classNamePassed}
          style={{ fontSize: '2.2rem', color: '#00bfff' }}
        ></i>
        <h3 className="h5 fw-bold mb-0">{headingContent}</h3>
      </div>
      <div className="d-flex flex-wrap gap-2">
        {items.map((item, idx) => (
          <span key={idx} className="tech-pill">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default SkillCard;
