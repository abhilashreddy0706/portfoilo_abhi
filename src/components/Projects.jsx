import React from 'react';

const Projects = ({ skillFilter, onClearFilter }) => {
  // Map skill categories to project types
  const categoryToProjectTypes = {
    "Programming Languages": ["Java / Backend", "Distributed Systems", "Machine Learning", "Python Development", "Computer Vision / AI", "Data Analytics", "Full Stack / Security"],
    "Data Analytics": ["Data Analytics", "Machine Learning"],
    "Backend Development": ["Java / Backend", "Distributed Systems", "Full Stack / Security"],
    "Frontend Development": ["Full Stack / Security"],
    "Computer Science Core": ["Distributed Systems", "Computer Vision / AI", "Machine Learning"],
    "Tools & DevOps": ["Java / Backend", "Distributed Systems", "Machine Learning", "Data Analytics", "Full Stack / Security", "Python Development", "Computer Vision / AI"]
  };

  const projectsData = [
    {
      title: "Digital Banking System",
      type: "Java / Backend",
      indicatorColor: "var(--accent-orange)",
      desc: "A robust, secure console and GUI-based digital banking application. Supports account setup, balance inquiries, deposit/withdrawal logs, interest computation, security validations, and persistent data transactions.",
      stack: ["Java", "OOP", "JDBC", "MySQL"],
      highlights: ["🏦 OOP Architecture", "🔒 Security Checks", "💾 Transaction Logs", "🗄️ SQL DB Integration"],
      github: "https://github.com/abhilashreddy0706/Digital-Bank"
    },
    {
      title: "SDORM – OS Resource Manager",
      type: "Distributed Systems",
      indicatorColor: "var(--accent-purple)",
      desc: "A Distributed Operating System Resource Manager (SDORM) designed to coordinate process scheduling, memory allocation, and synchronized file transfers across distributed network nodes.",
      stack: ["Java", "OS Concepts", "Sockets", "Multithreading"],
      highlights: ["💻 Process Scheduling", "📡 Socket Networking", "🧵 Multithreading", "📂 File Synchronization"],
      github: "https://github.com/abhilashreddy0706/OS_Project"
    },
    {
      title: "Uber Price Detection System",
      type: "Machine Learning",
      indicatorColor: "var(--accent-blue)",
      desc: "A predictive machine learning system analyzing dynamic trip fares. Extracts ride logs to map how dynamic variables like demand, surge multiplier, weather, traffic, and distance affect prices.",
      stack: ["Python", "Scikit-Learn", "Pandas", "NumPy"],
      highlights: ["🚘 Dynamic Fare Prediction", "📈 Regression Analysis", "🧹 Data Wrangling", "🤖 Scikit-Learn Models"],
      github: "https://github.com/abhilashreddy0706/UberTrip"
    },
    {
      title: "Sales Data Analysis & Dashboard",
      type: "Data Analytics",
      indicatorColor: "var(--accent-color)",
      desc: "End-to-end data analytics and business intelligence solution resolving transactional data pipelines. Performs statistical analysis and develops interactive executive reports:",
      features: [
        "Data cleaning and preprocessing in Python & Pandas",
        "Exploratory data analysis (EDA) & statistical profiling",
        "SQL-based query analysis for core sales parameters",
        "Excel-based data analysis & pivot table charting",
        "Interactive Tableau dashboards mapping dynamic KPI data",
        "KPI visualization & business insights recommendations"
      ],
      stack: ["Excel", "Tableau", "SQL", "Python", "Pandas"],
      highlights: ["📊 Interactive Dashboards", "🧹 Data Pipelines", "🔍 Exploratory Profiling", "📈 KPI Visualization"],
      github: "https://github.com/abhilashreddy0706"
    },
    {
      title: "Keeper – Secure Notes Application",
      type: "Full Stack / Security",
      indicatorColor: "var(--accent-orange)",
      desc: "Secure note-taking application with JWT authentication and persistent data storage. Users can securely authenticate, create and manage personal notes, and access their data through protected REST API endpoints.",
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "REST APIs", "JavaScript", "HTML", "CSS"],
      highlights: ["🔐 JWT Authentication", "📝 Note Management", "🛡️ Protected Routes", "🗄️ Database Storage", "🔄 REST APIs", "👤 User-specific Data"],
      github: "https://github.com/abhilashreddy0706/KeeperAdd",
      live: "https://keeper-add-sand.vercel.app"
    },
    {
      title: "Voice Assistant",
      type: "Python Development",
      indicatorColor: "var(--accent-blue)",
      desc: "Python-based voice assistant that processes voice commands and provides corresponding results, enabling users to interact with the application through natural voice input.",
      stack: ["Python"],
      highlights: ["🎙️ Voice Command Recognition", "🧠 Command Processing", "🐍 Python Development", "⚡ Real-Time Interaction", "🗣️ Speech-Based User Interface"],
      github: "https://github.com/abhilashreddy0706/voice-assistant"
    },
    {
      title: "Missing Person Detection Using AI",
      type: "Computer Vision / AI",
      indicatorColor: "var(--accent-purple)",
      desc: "AI-based computer vision system that detects and recognizes faces from input images or video and compares them with registered missing-person records to assist in identifying missing individuals.",
      stack: ["Python", "OpenCV", "face_recognition", "NumPy", "Computer Vision", "AI / Machine Learning"],
      highlights: ["🤖 AI-Based Detection", "👤 Face Recognition", "📷 Computer Vision", "🔍 Facial Matching", "🐍 Python", "⚡ Image/Video Processing"],
      github: "https://github.com/abhilashreddy0706"
    }
  ];

  // Filter projects based on selected skill category
  const allowedTypes = skillFilter && categoryToProjectTypes[skillFilter];
  const filteredProjects = allowedTypes
    ? projectsData.filter(proj => allowedTypes.includes(proj.type))
    : projectsData;

  return (
    <section id="projects">
      <div className="container">
        <div className="sec-header">
          <span className="sec-comment">// Works I have built</span>
          <h2 className="sec-title">Featured Projects</h2>
        </div>

        {skillFilter && (
          <div style={{ marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Filtered by:</span>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '6px 16px', borderRadius: '20px',
              background: 'rgba(0, 242, 254, 0.1)', border: '1px solid var(--accent-color)',
              color: 'var(--accent-color)', fontSize: '0.85rem', fontWeight: 500
            }}>
              {skillFilter}
              <span
                onClick={onClearFilter}
                style={{ cursor: 'pointer', fontSize: '1rem', opacity: 0.8, marginLeft: '4px' }}
              >✕</span>
            </span>
            <button
              onClick={onClearFilter}
              className="btn btn-secondary"
              style={{ padding: '6px 16px', fontSize: '0.8rem' }}
            >Show All Projects</button>
          </div>
        )}

        <div className="projects-grid">
          {filteredProjects.length > 0 ? filteredProjects.map((proj, idx) => (
            <div key={idx} className="proj-card reveal-item">
              <div className="proj-header">
                <div className="proj-type-badge">
                  <span className="proj-dot-indicator" style={{ background: proj.indicatorColor }}></span>
                  {proj.type}
                </div>
              </div>
              <div className="proj-body">
                <h3 className="proj-title">{proj.title}</h3>
                <p className="proj-desc">{proj.desc}</p>
                {proj.features && (
                  <ul className="proj-features-list">
                    {proj.features.map((feat, fIdx) => (
                      <li key={fIdx}>{feat}</li>
                    ))}
                  </ul>
                )}
                {proj.highlights && (
                  <div className="proj-highlights">
                    {proj.highlights.map((hl, hlIdx) => (
                      <span key={hlIdx} className="proj-hl-badge">{hl}</span>
                    ))}
                  </div>
                )}
                <div className="proj-stack">
                  {proj.stack.map((tech, tIdx) => (
                    <span key={tIdx} className="stack-badge">{tech}</span>
                  ))}
                </div>
                <div className="proj-actions">
                  {proj.github && (
                    <a href={proj.github} target="_blank" rel="noopener noreferrer" className="proj-btn proj-btn-secondary">
                      View GitHub
                    </a>
                  )}
                  {proj.live && (
                    <a href={proj.live} target="_blank" rel="noopener noreferrer" className="proj-btn proj-btn-primary">
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          )) : (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '40px 0', width: '100%' }}>
              No projects found for this skill category.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
