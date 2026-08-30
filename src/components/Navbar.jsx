import React, { useState } from 'react';

const Navbar = ({ activeSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavClick = (sectionId) => {
    setIsMenuOpen(false);
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header id="navbar">
      <div className="container nav-container">
        <a
          href="#hero"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
        >
          Abhilash<span>.dev</span>
        </a>
        <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`} id="nav-menu">
          <li>
            <a
              href="#hero"
              className={activeSection === 'hero' ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('hero');
              }}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#skills"
              className={activeSection === 'skills' ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('skills');
              }}
            >
              Skills
            </a>
          </li>
          <li>
            <a
              href="#projects"
              className={activeSection === 'projects' ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('projects');
              }}
            >
              Projects
            </a>
          </li>
          <li>
            <a
              href="#education"
              className={activeSection === 'education' ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('education');
              }}
            >
              Education
            </a>
          </li>
          <li>
            <a
              href="#certs"
              className={activeSection === 'certs' ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('certs');
              }}
            >
              Certifications
            </a>
          </li>
          <li>
            <a
              href="#achievements"
              className={activeSection === 'achievements' ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('achievements');
              }}
            >
              Achievements
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className={activeSection === 'contact' ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
            >
              Contact
            </a>
          </li>
        </ul>
        <div className="menu-toggle" id="menu-toggle" onClick={toggleMenu}>
          {isMenuOpen ? '✕' : '☰'}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
