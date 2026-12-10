
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';



function XellenixLogo() {
  return (
    <svg
      viewBox="0 0 64 64"
      width="38"
      height="38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Bold silver diagonal */}
      <path
        d="M12 12 L22 12 L52 52 L42 52 Z"
        fill="#FFFFFF"
      />

      {/* Bold electric-blue diagonal */}
      <path
        d="M42 12 L52 12 L22 52 L12 52 Z"
        fill="#72D8FF"
      />

      {/* Premium connection detail */}
      <circle cx="53" cy="11" r="3" fill="#FFFFFF" />
      <circle cx="11" cy="53" r="3" fill="#72D8FF" />
    </svg>
  );
}



function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link
          to="/"
          className="brand"
          onClick={() => setMenuOpen(false)}
          aria-label="Xellenix Tech Solutions Home"
        >
          <span className="brand-icon">
            <XellenixLogo />
          </span>

          <span className="brand-text">
            <strong>XELLENIX</strong>
            <small>TECH SOLUTIONS</small>
          </span>
        </Link>

        <nav className={`nav-links ${menuOpen ? 'active' : ''}`}>
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                isActive ? 'nav-link active-link' : 'nav-link'
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/contact"
            className="nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            Get Started <ArrowUpRight size={17} />
          </Link>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
