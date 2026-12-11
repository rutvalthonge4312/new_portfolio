import React from 'react';

const EducationTimeline = () => {
  const educationData = [
    {
      institution: 'PES Modern College of Engineering, Pune',
      period: '2021 – 2025',
      degree: 'B.E. in Information Technology',
      score: 'CGPA: 8.23',
    },
    {
      institution: 'Mother Public School, Madha',
      period: '2021',
      degree: 'Class 12th (HSC), Maharashtra Board',
      score: 'Percentage: 89.86%',
    },
    {
      institution: 'Maharashtra Vidyalaya, Barshi',
      period: '2019',
      degree: 'Class 10th (SSC), Maharashtra Board',
      score: 'Percentage: 95.60%',
    },
  ];

  return (
    <section className="timeline-container" id="education">
      <h2 className="timeline-title title-head">
        About <span>Education</span>
      </h2>

      <div className="timeline">
        {educationData.map((item, index) => (
          <div key={index} className="timeline-item">
            <div
              data-aos={index % 2 === 0 ? 'fade-left' : 'fade-right'}
              className={`timeline-content ${
                index % 2 === 0 ? 'left' : 'right'
              }`}
            >
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                <span className="education-badge">{item.period}</span>
                <span className="tech-pill">{item.score}</span>
              </div>
              <h3>{item.institution}</h3>
              <p>{item.degree}</p>
            </div>
            <div className="timeline-dot"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EducationTimeline;
