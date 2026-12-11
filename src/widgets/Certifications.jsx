import React from 'react';

const certifications = [
  {
    title: 'Java Full Stack Development',
    issuer: 'Linkcode Technologies Pvt. Ltd., Pune',
    mode: 'Offline / Classroom',
    link: 'https://drive.google.com/file/d/1NTYpXt6Hac64GJZHU_LWrn9CabjjhkCD/view?usp=drive_link',
    icon: 'fab fa-java',
  },
  {
    title: 'Build Responsive Real-World Websites with HTML and CSS',
    issuer: 'Udemy',
    mode: 'Online',
    link: 'https://drive.google.com/file/d/1MlPuxN_MNZ0A_YC4fOwhV4YHtf2HXUH3/view?usp=drive_link',
    icon: 'fab fa-html5',
  },
  {
    title: 'JavaScript For Beginners Complete Course',
    issuer: 'Udemy',
    mode: 'Online',
    link: 'https://drive.google.com/file/d/1Zpa_H3ZrT4FXUVqiAbhZP2n2TOd6tRpB/view?usp=drive_link',
    icon: 'fab fa-js',
  },
];

function Certifications() {
  return (
    <section className="section-alt" id="certifications">
      <div className="container">
        <h2 className="title-head text-center">
          Certified <strong>Courses</strong>
        </h2>

        <div className="row g-4">
          {certifications.map((cert, index) => (
            <div key={index} className="col-lg-4 col-md-6 col-12">
              <div data-aos="fade-up" className="certification-card">
                <div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="project-icon-box">
                      <i className={cert.icon}></i>
                    </div>
                    <span className="education-badge">{cert.mode}</span>
                  </div>
                  <h3 className="h5 fw-bold text-white mb-2">{cert.title}</h3>
                  <p className="text-gray-300 mb-4">
                    <i className="fas fa-award text-info me-2"></i>
                    {cert.issuer}
                  </p>
                </div>

                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-info btn-sm rounded-pill px-3 align-self-start"
                >
                  <i className="fas fa-external-link-alt me-2"></i>
                  View Certificate
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
