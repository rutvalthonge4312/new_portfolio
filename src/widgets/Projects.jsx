import React from 'react';
import ProjectCard from './sub_widgets/ProjectCard';

const Projects = () => {
  const projectData = [
    {
      title: 'Brain Tumour Detection Website',
      icon: 'fas fa-brain',
      techStack: [
        'React.js',
        'Redux',
        'Python',
        'Django REST Framework',
        'Deep Learning',
      ],
      highlights: [
        'Developed a web-based Brain Tumour Detection application for analyzing MRI scans and displaying prediction results.',
        'Built an interactive and responsive frontend using React.js and Redux for image upload and result visualization.',
        'Developed RESTful backend APIs using Django REST Framework to handle image processing and prediction requests.',
        'Integrated frontend and backend services for seamless communication and result management.',
        'Implemented functionality for displaying prediction results and managing detection records.',
      ],
    },
    {
      title: 'Railway Management Applications',
      icon: 'fas fa-train',
      techStack: [
        'React.js',
        'Python',
        'Django REST Framework',
        'REST APIs',
        'SQL',
      ],
      highlights: [
        'Worked on railway-related software applications involving frontend development and backend API integration.',
        'Developed and maintained RESTful APIs using Python Django REST Framework.',
        'Implemented application business logic and database operations.',
        'Coordinated technical activities within a 4-member development team.',
        'Contributed to debugging, testing, issue resolution, and application feature enhancements.',
      ],
    },
  ];

  return (
    <section className="section-dark" id="project">
      <div className="container">
        <h2 className="title-head text-center">
          Featured <strong>Projects</strong>
        </h2>

        <div className="row g-4">
          {projectData.map((project, index) => (
            <div key={index} className="col-lg-6 col-md-12">
              <ProjectCard
                title={project.title}
                icon={project.icon}
                techStack={project.techStack}
                highlights={project.highlights}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
