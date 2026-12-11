import React from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';

function Footer() {
  return (
    <footer className="footer text-white py-5" id="contact">
      <div className="container text-center">
        <div className="row g-4">
          <div className="col-md-4">
            <h5>Contact Details</h5>
            <p className="mb-2">
              <a href="tel:+918308409390">
                <i className="fas fa-phone-alt"></i> +91 8308409390
              </a>
            </p>
            <p className="mb-0">
              <a href="mailto:rutvalthonge4312@gmail.com">
                <i className="fas fa-envelope"></i> rutvalthonge4312@gmail.com
              </a>
            </p>
          </div>

          <div className="col-md-4">
            <h5>Connect</h5>
            <div className="d-flex justify-content-center gap-4">
              <a
                href="https://www.linkedin.com/in/rutval-thonge-89b761232/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <i className="fab fa-linkedin fa-lg"></i>LinkedIn
              </a>
              <a
                href="https://github.com/rutvalthonge4312"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <i className="fab fa-github fa-lg"></i>GitHub
              </a>
            </div>
          </div>

          <div className="col-md-4">
            <h5>Location</h5>
            <p className="mb-0">
              <i className="fas fa-map-marker-alt"></i> Pune, India
            </p>
          </div>
        </div>

        <hr className="my-4 border-secondary opacity-25" />
        <p className="mb-0 small text-secondary">
          &copy; {new Date().getFullYear()} Rutval B. Thonge. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
