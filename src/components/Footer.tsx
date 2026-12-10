
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

function XellenixLogo() {
  return (
    <svg
      viewBox="0 0 64 64"
      width="30"
      height="30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 12 L22 12 L52 52 L42 52 Z"
        fill="#FFFFFF"
      />

      <path
        d="M42 12 L52 12 L22 52 L12 52 Z"
        fill="#72D8FF"
      />

      <circle cx="53" cy="11" r="3" fill="#FFFFFF" />
      <circle cx="11" cy="53" r="3" fill="#72D8FF" />
    </svg>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <div className="footer-logo">
            <XellenixLogo />
            <strong>XELLENIX</strong>
          </div>

          <p>Where Logic Meets More Innovation.</p>
          <span>Fixing. Building. Connecting.</span>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-links">
          <h3>Our Services</h3>
          <Link to="/services">Computer Support</Link>
          <Link to="/services">Networking</Link>
          <Link to="/services">CCTV Solutions</Link>
          <Link to="/services">Web Development</Link>
        </div>

        <div className="footer-contact">
          <h3>Have a project?</h3>
          <p>Let's discuss your technology needs.</p>
          <Link to="/contact">
            Get in Touch <ArrowUpRight size={17} />
          </Link>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Xellenix Tech Solutions.
        All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
