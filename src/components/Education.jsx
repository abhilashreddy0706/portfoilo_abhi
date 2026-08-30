import React from 'react';

const Education = () => {
  const educationData = [
    {
      degree: "B.Tech — Computer Science & Engineering (AI & ML)",
      school: "Malla Reddy Engineering College, Hyderabad",
      year: "2023 - Present",
      desc: "Undergraduate studies focused on data structures, algorithms, machine learning model engineering, databases, and full-stack software development.",
      score: "CGPA: 8.48 / 10"
    },
    {
      degree: "Intermediate (Class XII) — MPC",
      school: "Sri Chaitanya Junior College, Hyderabad",
      year: "2021 - 2023",
      desc: "Completed board syllabus specializing in Mathematics, Physics, and Chemistry (MPC).",
      score: "Score: 96.3%"
    },
    {
      degree: "Secondary School Certificate (Class X)",
      school: "Celestial High School, Siddipet",
      year: "Completed 2021",
      desc: "Secondary education curriculum highlighting science, mathematics, and communication skills.",
      score: "GPA: 10.0 / 10"
    }
  ];

  return (
    <section id="education">
      <div className="container">
        <div className="sec-header">
          <span className="sec-comment">// My academic history</span>
          <h2 className="sec-title">Education</h2>
        </div>

        <div className="timeline">
          {educationData.map((edu, idx) => (
            <div key={idx} className="timeline-item reveal-item">
              <div className="timeline-dot"></div>
              <div className="timeline-card">
                <div className="tl-header">
                  <h3 className="tl-title">{edu.degree}</h3>
                  <span className="tl-year">{edu.year}</span>
                </div>
                <div className="tl-school">{edu.school}</div>
                <p className="tl-desc">{edu.desc}</p>
                <span className="tl-score">{edu.score}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
