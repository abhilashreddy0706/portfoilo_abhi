import React from 'react';

const Achievements = () => {
  const achievements = [
    {
      icon: '🥈',
      color: 'var(--accent-blue)',
      title: 'Vishesh Technical Event — Runner-up (2025)',
      desc: 'Secured the runner-up position in the Vishesh Technical Event by demonstrating technical knowledge, problem-solving abilities, and practical implementation skills.'
    },
    {
      icon: '📜',
      color: 'var(--accent-color)',
      title: 'HackerRank Certifications — Java, Python & SQL',
      desc: 'Earned certifications in Java, Python, and SQL, demonstrating proficiency in programming, problem-solving, database querying, and core technical concepts.'
    },
    {
      icon: '🚀',
      color: 'var(--accent-purple)',
      title: 'Hackathon Participation',
      desc: 'Participated in hackathons and technical events, representing my team and contributing to the development of innovative solutions through collaboration, problem-solving, and technical implementation.'
    },
    {
      icon: '💻',
      color: 'var(--accent-green)',
      title: 'DSA & Competitive Programming',
      desc: 'Regularly practice Data Structures and Algorithms on LeetCode and HackerRank, solving coding problems to strengthen algorithmic thinking, problem-solving skills, and programming proficiency.'
    },
    {
      icon: '🎓',
      color: 'var(--accent-orange)',
      title: 'Technical Workshops & Learning',
      desc: 'Attended technical workshops on Java, Python, Machine Learning, and Full-Stack Development to gain practical knowledge, explore modern technologies, and strengthen software development skills.'
    }
  ];

  return (
    <section id="achievements">
      <div className="container">
        <div className="sec-header">
          <span className="sec-comment">// What I have earned</span>
          <h2 className="sec-title">Achievements</h2>
        </div>
        <div className="achievements-grid">
          {achievements.map((a, i) => (
            <div key={i} className="achievement-card reveal-item" style={{ borderLeft: `4px solid ${a.color}` }}>
              <div className="achievement-icon" style={{ color: a.color }}>{a.icon}</div>
              <div className="achievement-body">
                <h3 className="achievement-title">{a.title}</h3>
                <p className="achievement-desc">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
