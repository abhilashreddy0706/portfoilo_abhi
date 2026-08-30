import React from 'react';

const Skills = ({ onSkillClick }) => {
  const skillsData = [
    {
      category: "Programming Languages",
      icon: "💻",
      color: "var(--accent-color)",
      skills: ["Java", "Python", "SQL"]
    },
    {
      category: "Data Analytics",
      icon: "📊",
      color: "var(--accent-purple)",
      skills: ["Microsoft Excel", "Tableau", "Pandas", "NumPy", "Data Cleaning", "EDA", "Data Visualization", "Dashboard Development"]
    },
    {
      category: "Backend Development",
      icon: "⚙️",
      color: "var(--accent-orange)",
      skills: ["Node.js", "Express.js", "REST APIs", "MongoDB", "MERN Stack"]
    },
    {
      category: "Frontend Development",
      icon: "🎨",
      color: "var(--accent-blue)",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js"]
    },
    {
      category: "Computer Science Core",
      icon: "🧠",
      color: "#ef4444",
      skills: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks", "OpenCV & CNN", "Scikit-learn"]
    },
    {
      category: "Tools & DevOps",
      icon: "🛠️",
      color: "var(--accent-green)",
      skills: ["Git", "GitHub", "VS Code", "PyCharm", "Postman", "Microsoft Azure", "Azure AI"]
    }
  ];

  return (
    <section id="skills">
      <div className="container">
        <div className="sec-header">
          <span className="sec-comment">// What I excel at</span>
          <h2 className="sec-title">Technical Expertise</h2>
        </div>
        <p style={{ color: 'var(--text-muted)', marginBottom: '30px', fontSize: '0.95rem' }}>
          💡 Click on any skill category to see related projects
        </p>

        <div className="skills-grid">
          {skillsData.map((item, idx) => (
            <div
              key={idx}
              className="skill-card reveal-item"
              style={{ borderBottom: `2px solid ${item.color || 'var(--border-color)'}`, cursor: 'pointer' }}
              onClick={() => onSkillClick && onSkillClick(item.category)}
            >
              <div className="sc-header">
                <div className="sc-icon" style={{ color: item.color }}>{item.icon}</div>
                <h3 className="sc-title">{item.category}</h3>
              </div>
              <div className="sc-badges">
                {item.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="sc-badge">{skill}</span>
                ))}
              </div>
              <div style={{ marginTop: 'auto', paddingTop: '12px', textAlign: 'right' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--accent-color)', opacity: 0.7 }}>View Projects →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
