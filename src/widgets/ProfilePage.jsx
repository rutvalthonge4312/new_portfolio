import React from 'react';
import myphoto from '../images/myphoto.png';
import resume from '../documents/Rutval_Bharat_Thonge_Resume.pdf';

function ProfilePage() {
  return (
    <section className="section-dark" id="home">
      <div className="container">
        <div className="row align-items-center g-4">
          {/* Text Section */}
          <div className="col-lg-7 col-md-12 text-center text-lg-start">
            <div className="hero-card">
              <p className="text-info fw-semibold mb-1 fs-5">Hello, I'm</p>
              <h1 className="display-5 fw-bold text-white mb-2">
                Rutval B. Thonge
              </h1>
              <h2 className="h4 fw-semibold mb-3 text-light">
                Software Engineer —{' '}
                <span className="text-info">
                  Java Full Stack &amp; Backend Developer
                </span>
              </h2>

              <div className="hero-meta-strip justify-content-center justify-content-lg-start mb-4">
                <a href="tel:+918308409390" className="hero-meta-item">
                  <i className="fas fa-phone-alt"></i>
                  <span>+91 8308409390</span>
                </a>
                <a
                  href="mailto:rutvalthonge4312@gmail.com"
                  className="hero-meta-item"
                >
                  <i className="fas fa-envelope"></i>
                  <span>rutvalthonge4312@gmail.com</span>
                </a>
                <span className="hero-meta-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>Pune, India</span>
                </span>
              </div>

              <p className="profile-summary mb-4">
                Software Engineer with 2+ years of experience in Java Full Stack
                and Backend Development, specializing in Java, Spring Boot,
                React.js, and Android application development. Experienced in
                building RESTful APIs using Java Spring Boot and Python Django
                REST Framework, and integrating frontend and backend systems.
                Skilled in Java, Spring Boot, React.js, Redux, SQL, and database
                management. Strong understanding of Object-Oriented Programming,
                Data Structures and Algorithms, MVC Architecture, API
                integration, debugging, and the software development lifecycle.
                Experienced in Agile environments, collaborating with
                cross-functional teams to deliver software solutions.
              </p>

              <div className="social-links d-flex flex-wrap gap-2 justify-content-center justify-content-lg-start mb-4">
                <a
                  href="https://www.linkedin.com/in/rutval-thonge-89b761232/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-linkedin"></i>
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/rutvalthonge4312"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-github"></i>
                  <span>GitHub</span>
                </a>
                <a href="mailto:rutvalthonge4312@gmail.com">
                  <i className="fas fa-envelope"></i>
                  <span>Email</span>
                </a>
              </div>

              <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start">
                <a
                  href={resume}
                  download="Rutval_B_Thonge_Resume.pdf"
                  className="btn btn-info px-4 py-2 rounded-pill"
                >
                  <i className="fas fa-download me-2"></i>
                  Download CV
                </a>
                <a
                  href="#exp"
                  className="btn btn-outline-info px-4 py-2 rounded-pill"
                >
                  View Experience
                </a>
              </div>
            </div>
          </div>

          {/* Image Section */}
          <div className="col-lg-5 col-md-12 d-flex justify-content-center">
            <div data-aos="fade-up" className="hero-portrait-wrap">
              <img
                src={myphoto}
                className="img-fluid hero-portrait"
                alt="Rutval B. Thonge"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProfilePage;
