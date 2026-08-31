import React from 'react';

const Hero = ({ onOpenResume }) => {
  return (
    <section id="hero">
      <div className="container hero-wrapper">
        <div className="hero-content">
          <div className="hero-intro">Undergraduate Student</div>
          <h1 className="hero-name">
            Gorita <span>Abhilash Reddy</span>
          </h1>

          <div className="hero-taglines">
            <span className="hero-tag">Computer Science Undergraduate</span>
            <span className="hero-tag">Java &amp; Backend Developer</span>
            <span className="hero-tag">Data Analytics Enthusiast</span>
            <span className="hero-tag">AI &amp; Machine Learning Enthusiast</span>
          </div>

          <p className="hero-desc" style={{ marginTop: '20px' }}>
            I'm a <strong>Computer Science and Engineering (AI &amp; ML) undergraduate</strong> with a strong foundation in <strong>Java, Data Structures &amp; Algorithms, OOP, DBMS, and SQL</strong>. I'm passionate about <strong>backend and full-stack development</strong>, with hands-on experience building REST APIs and web applications using <strong>Node.js, Express.js, React.js, MongoDB, and MySQL</strong>.
          </p>
          <p className="hero-desc" style={{ marginTop: '14px' }}>
            I also have an interest in <strong>Data Analytics and AI/ML</strong>, working with technologies such as <strong>Python, Pandas, NumPy, Scikit-learn, Excel, and Tableau</strong>. I enjoy solving problems, building practical projects, and continuously learning new technologies to develop <strong>efficient, scalable, and reliable software solutions</strong>.
          </p>

          {/* Hero CTAs */}
          <div className="hero-ctas" style={{ marginTop: '28px' }}>
            <button
              type="button"
              onClick={onOpenResume}
              className="btn btn-primary"
            >
              📄 View Resume
            </button>
            <a
              href="/resume.pdf"
              download="Abhilash_Reddy_Resume.pdf"
              className="btn btn-secondary"
            >
              ⬇ Download Resume
            </a>
            <a
              href="#contact"
              className="btn btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              💬 Contact Me
            </a>
          </div>

          {/* ── Core Strengths Grid ── */}
          <div style={{ marginTop: '36px' }}>
            <div className="about-highlight-title" style={{ marginBottom: '16px', fontSize: '1rem' }}>
              // Core Strengths
            </div>
            <div className="hero-strengths-grid">
              <div className="hero-strength-card">
                <span className="strength-icon">⚙️</span>
                <div className="strength-info">
                  <strong>Backend Development</strong>
                </div>
              </div>
              <div className="hero-strength-card">
                <span className="strength-icon">☕</span>
                <div className="strength-info">
                  <strong>Java Engineering</strong>
                </div>
              </div>
              <div className="hero-strength-card">
                <span className="strength-icon">📊</span>
                <div className="strength-info">
                  <strong>Data Analytics</strong>
                </div>
              </div>
              <div className="hero-strength-card">
                <span className="strength-icon">🌐</span>
                <div className="strength-info">
                  <strong>Full-Stack Web</strong>
                </div>
              </div>
              <div className="hero-strength-card">
                <span className="strength-icon">🤖</span>
                <div className="strength-info">
                  <strong>AI / Machine Learning</strong>
                </div>
              </div>
              <div className="hero-strength-card">
                <span className="strength-icon">🏆</span>
                <div className="strength-info">
                  <strong>Problem Solving</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Photo + Resume Buttons */}
        <div className="hero-img-container">
          <div className="hero-img-frame">
            <img src="/profile.jpg" alt="Gorita Abhilash Reddy" />
            <div className="hero-img-ring"></div>
          </div>
          {/* Resume buttons below photo */}
          <div className="hero-photo-ctas" style={{ gap: '10px' }}>
            <button
              type="button"
              onClick={onOpenResume}
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              👁️ View Resume
            </button>
            <a
              href="/resume.pdf"
              download="Abhilash_Reddy_Resume.pdf"
              className="btn btn-secondary"
              style={{ width: '100%' }}
            >
              ⬇ Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
