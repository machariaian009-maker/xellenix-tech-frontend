
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Monitor, Network, ShieldCheck } from 'lucide-react';

const About = () => {
  return (
    <section className="about-page">
      <div className="about-content">
        <span className="section-label">ABOUT XELLENIX</span>

        <h1>Where Logic Meets More Innovation.</h1>

        <p>
          Xellenix Tech Solutions is a technology-focused initiative
          providing practical IT support, networking, CCTV and web
          development solutions for individuals and businesses.
        </p>

        <p>
          Our approach combines practical technical experience,
          problem-solving and modern technology to help address
          everyday technology challenges.
        </p>

        <Link to="/contact" className="primary-button">
          Work With Us <ArrowRight size={18} />
        </Link>
      </div>

      <div className="about-features">
        <div><Monitor /> Computer Support</div>
        <div><Network /> Networking Solutions</div>
        <div><ShieldCheck /> CCTV & IT Support</div>
        <div><Code2 /> Web Development</div>
      </div>
    </section>
  );
};

export default About;
