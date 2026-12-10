
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Monitor,
  Code2,
  Network,
  Camera,
  Headphones,
  ShieldCheck,
  CheckCircle
} from 'lucide-react';

function XellenixLogo() {
  return (
    <svg
      viewBox="0 0 64 64"
      width="88"
      height="88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Xellenix X Connection logo"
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

const services = [
  {
    icon: <Monitor size={27} />,
    title: 'Computer Support',
    description: 'Computer diagnostics, maintenance, hardware troubleshooting and software installation.'
  },
  {
    icon: <Network size={27} />,
    title: 'Networking & Wi-Fi',
    description: 'Network configuration, router setup and reliable connectivity troubleshooting.'
  },
  {
    icon: <Camera size={27} />,
    title: 'CCTV Solutions',
    description: 'CCTV setup, camera configuration, DVR/NVR support and maintenance.'
  },
  {
    icon: <Code2 size={27} />,
    title: 'Web Development',
    description: 'Modern business websites, web applications and digital solutions.'
  },
  {
    icon: <Headphones size={27} />,
    title: 'IT Support',
    description: 'Technical assistance, printer troubleshooting and everyday IT support.'
  },
  {
    icon: <ShieldCheck size={27} />,
    title: 'Software Solutions',
    description: 'Software installation, configuration, updates and troubleshooting.'
  }
];

const Home = () => {
  return (
    <div className="home-page">

      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">
            TECHNOLOGY • INNOVATION • SOLUTIONS
          </span>

          <h1>
            Technology Problems?
            <span> We've Got You Covered.</span>
          </h1>

          <p>
            From reliable IT support and networking to CCTV solutions
            and modern web development, Xellenix Tech Solutions helps
            individuals and businesses solve technology challenges.
          </p>

          <div className="hero-buttons">
            <Link to="/contact" className="primary-button">
              Request a Service <ArrowRight size={19} />
            </Link>

            <Link to="/services" className="secondary-button">
              Explore Services
            </Link>
          </div>

          <div className="hero-points">
            <span><CheckCircle size={16} /> Practical IT Solutions</span>
            <span><CheckCircle size={16} /> Modern Technology</span>
            <span><CheckCircle size={16} /> Customer Focused</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow"></div>

          <div className="tech-card">
            <div className="tech-card-top">
              <span className="status-dot"></span>
              <span>XELLENIX SYSTEMS</span>
              <span>● ● ●</span>
            </div>

            <div className="tech-icon">
              <XellenixLogo />
            </div>

            <h3>Where Logic Meets More Innovation.</h3>
            <p>Fixing. Building. Connecting.</p>

            <div className="tech-lines">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="section-heading">
          <span>WHAT WE DO</span>
          <h2>Technology Services That Move You Forward</h2>
          <p>
            Practical technology services designed to keep your
            systems connected, secure and productive.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <article className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link to="/services">
                Learn More <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="why-section">
        <div>
          <span className="section-label">WHY XELLENIX?</span>
          <h2>Technology Should Make Life Easier.</h2>
          <p>
            We focus on understanding technology challenges and
            providing practical solutions that help people and
            businesses work more effectively.
          </p>

          <Link to="/about" className="primary-button">
            Discover Xellenix <ArrowRight size={18} />
          </Link>
        </div>

        <div className="why-list">
          <div>
            <CheckCircle />
            <span>
              <strong>Practical Solutions</strong>
              <small>Solutions focused on real technology needs.</small>
            </span>
          </div>

          <div>
            <CheckCircle />
            <span>
              <strong>Modern Technology</strong>
              <small>Using modern tools and development technologies.</small>
            </span>
          </div>

          <div>
            <CheckCircle />
            <span>
              <strong>Customer Focus</strong>
              <small>Clear communication and attention to requirements.</small>
            </span>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <span>LET'S SOLVE YOUR TECHNOLOGY CHALLENGE</span>
        <h2>Ready to Get Started?</h2>
        <p>Tell us what you need. Let's find the right solution.</p>

        <Link to="/contact" className="primary-button">
          Contact Xellenix <ArrowRight size={18} />
        </Link>
      </section>

    </div>
  );
};

export default Home;
