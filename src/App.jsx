import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ResumeModal from './components/ResumeModal';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [skillFilter, setSkillFilter] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    // Custom cursor follower logic
    const cur = document.getElementById('cur');
    const cur2 = document.getElementById('cur2');

    const handleMouseMove = (e) => {
      if (cur) {
        cur.style.left = e.clientX + 'px';
        cur.style.top = e.clientY + 'px';
      }
      setTimeout(() => {
        if (cur2) {
          cur2.style.left = e.clientX + 'px';
          cur2.style.top = e.clientY + 'px';
        }
      }, 70);
    };

    document.addEventListener('mousemove', handleMouseMove);

    // Expand cursor hover targets
    const hoverElements = 'a, button, .skill-card, .proj-card, .timeline-card, .cert-card, .contact-card, .menu-toggle';
    
    const handleMouseEnter = () => {
      if (cur && cur2) {
        cur.style.width = '14px';
        cur.style.height = '14px';
        cur2.style.width = '46px';
        cur2.style.height = '46px';
        cur2.style.borderColor = 'rgba(0, 242, 254, 0.8)';
      }
    };

    const handleMouseLeave = () => {
      if (cur && cur2) {
        cur.style.width = '8px';
        cur.style.height = '8px';
        cur2.style.width = '30px';
        cur2.style.height = '30px';
        cur2.style.borderColor = 'rgba(0, 242, 254, 0.4)';
      }
    };

    const applyCursorEffects = () => {
      document.querySelectorAll(hoverElements).forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
        el.addEventListener('mouseenter', handleMouseEnter);
        el.addEventListener('mouseleave', handleMouseLeave);
      });
    };

    applyCursorEffects();

    // Scroll highlights & navbar shadows
    const handleScroll = () => {
      const header = document.getElementById('navbar');
      if (header) {
        if (window.scrollY > 20) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      }
    };
    window.addEventListener('scroll', handleScroll);

    // Active nav highlight based on scroll position
    const sections = ['hero', 'skills', 'projects', 'education', 'certs', 'achievements', 'contact'];
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-60px 0px -40% 0px' }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    // Scroll Reveal Animations
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('on');
          }
        });
      },
      { threshold: 0.1 }
    );

    const observeRevealElements = () => {
      document
        .querySelectorAll('.skill-card, .proj-card, .timeline-item, .cert-card, section, .sec-header, .contact-layout')
        .forEach((el) => {
          el.classList.add('reveal-item');
          revealObserver.observe(el);
        });
    };

    observeRevealElements();

    // Mutation observer to re-run layout checks when react updates/renders elements
    const rootEl = document.getElementById('root');
    const mutationObserver = new MutationObserver(() => {
      applyCursorEffects();
      observeRevealElements();
    });
    if (rootEl) {
      mutationObserver.observe(rootEl, { childList: true, subtree: true });
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      revealObserver.disconnect();
      sectionObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  const handleSkillClick = (category) => {
    setSkillFilter(category);
    setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <>
      <div id="cur"></div>
      <div id="cur2"></div>
      <Navbar activeSection={activeSection} onOpenResume={() => setIsResumeOpen(true)} />
      <Hero onOpenResume={() => setIsResumeOpen(true)} />
      <Skills onSkillClick={handleSkillClick} />
      <Projects skillFilter={skillFilter} onClearFilter={() => setSkillFilter(null)} />
      <Education />
      <Certifications />
      <Achievements />
      <Contact />
      <Footer />
      <ScrollToTop />
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  );
}

export default App;
