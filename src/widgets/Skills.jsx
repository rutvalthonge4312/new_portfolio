import React from 'react';
import SkillCard from './sub_widgets/SkillCard';

const skillGroups = [
  {
    icon: 'bx bx-code-curly',
    title: 'Languages',
    items: ['Java', 'Python', 'JavaScript', 'SQL', 'C'],
  },
  {
    icon: 'bx bx-layout',
    title: 'Frontend Development',
    items: ['React.js (Redux)', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    icon: 'bx bx-server',
    title: 'Backend & Database',
    items: [
      'Java (JDBC, Spring, Spring Boot, Spring MVC)',
      'Python Django REST Framework',
      'RESTful APIs',
      'MySQL',
    ],
  },
  {
    icon: 'bx bx-chip',
    title: 'Technical Skills',
    items: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'MVC Architecture',
      'REST API Integration',
      'SDLC',
    ],
  },
  {
    icon: 'bx bx-wrench',
    title: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'GitLab', 'Postman', 'Jira', 'Figma'],
  },
  {
    icon: 'bx bx-book-open',
    title: 'Relevant Coursework',
    items: [
      'Object-Oriented Programming',
      'Data Structures and Algorithms',
      'Database Management Systems',
      'Web Development',
      'Android Development',
    ],
  },
];

function Skills() {
  return (
    <section className="section-alt" id="skill">
      <div className="container">
        <h2 className="title-head text-center">
          Skills &amp; <strong>Coursework</strong>
        </h2>
        <div className="row g-4">
          {skillGroups.map((group, index) => (
            <div key={index} className="col-lg-4 col-md-6 col-12">
              <SkillCard
                classNamePassed={group.icon}
                headingContent={group.title}
                items={group.items}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
