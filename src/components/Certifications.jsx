import React, { useState, useEffect } from 'react';

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  const certsData = [
    {
      title: "Microsoft Azure AI Fundamentals",
      issuer: "Microsoft & Certiport",
      icon: "☁️",
      meta: "CERTIFIED — MARCH 2025",
      image: "/certificates/azure-ai-cert.jpg",
      credentialId: "wyUEE-48DB",
      verifyUrl: "https://verify.certiport.com"
    },
    {
      title: "HackerRank Java (Basic)",
      issuer: "HackerRank",
      icon: "☕",
      meta: "CERTIFIED — AUG 2026",
      image: "/certificates/hackerrank-java-cert.jpg",
      credentialId: "2F0FB940F51F",
      verifyUrl: "https://www.hackerrank.com/certificates/2f0fb940f51f"
    },
    {
      title: "HackerRank Python (Basic)",
      issuer: "HackerRank",
      icon: "🐍",
      meta: "CERTIFIED — AUG 2026",
      image: "/certificates/hackerrank-python-cert.jpg",
      credentialId: "215D1E1CFE86",
      verifyUrl: "https://www.hackerrank.com/certificates/215d1e1cfe86"
    },
    {
      title: "Vishesh Technical Event",
      issuer: "Technical Symposium",
      icon: "🏆",
      meta: "RUNNER-UP — 2025",
      image: null,
      credentialId: null,
      verifyUrl: null
    }
  ];

  // Close modal on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    if (selectedCert) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCert]);

  return (
    <section id="certs">
      <div className="container">
        <div className="sec-header">
          <span className="sec-comment">// Verified credentials</span>
          <h2 className="sec-title">Certifications &amp; Wins</h2>
        </div>

        <div className="certs-grid">
          {certsData.map((cert, idx) => (
            <div
              key={idx}
              className={`cert-card reveal-item ${cert.image ? 'clickable' : ''}`}
              onClick={() => cert.image && setSelectedCert(cert)}
              style={{ cursor: cert.image ? 'pointer' : 'default' }}
            >
              <div className="cert-icon">{cert.icon}</div>
              <div className="cert-info">
                <h4 className="cert-title">{cert.title}</h4>
                <span className="cert-meta">{cert.meta}</span>
              </div>
              {cert.image && (
                <button
                  type="button"
                  className="cert-view-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCert(cert);
                  }}
                  title="View Certificate"
                >
                  <span>👁️ View</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CERTIFICATE LIGHTBOX MODAL */}
      {selectedCert && (
        <div
          className="cert-modal-backdrop"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="cert-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cert-modal-header">
              <div className="cert-modal-title-box">
                <span className="cert-modal-badge">{selectedCert.issuer}</span>
                <h3>{selectedCert.title}</h3>
                {selectedCert.credentialId && (
                  <p className="cert-modal-id">Credential ID: <code>{selectedCert.credentialId}</code></p>
                )}
              </div>
              <button
                type="button"
                className="cert-modal-close-btn"
                onClick={() => setSelectedCert(null)}
                title="Close"
              >
                ✕
              </button>
            </div>

            <div className="cert-modal-body">
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="cert-modal-img"
              />
            </div>

            <div className="cert-modal-footer">
              {selectedCert.verifyUrl && (
                <a
                  href={selectedCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ padding: '8px 18px', fontSize: '0.82rem' }}
                >
                  🔗 Verify Credential
                </a>
              )}
              <a
                href={selectedCert.image}
                download={`${selectedCert.title.replace(/\s+/g, '_')}_Certificate.jpg`}
                className="btn btn-primary"
                style={{ padding: '8px 18px', fontSize: '0.82rem' }}
              >
                ⬇ Download Certificate
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;
