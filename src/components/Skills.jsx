export default function Skills() {
  const skillCategories = [
    { cat: '⬡ Frontend', tags: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'React.js', 'Chart.js'] },
    { cat: '⬡ Backend', tags: ['Node.js', 'Express.js', 'Socket.io', 'REST APIs', 'JWT Auth'] },
    { cat: '⬡ Databases', tags: ['MongoDB', 'MySQL', 'SQLite', 'DBMS'] },
    { cat: '⬡ Languages', tags: ['Python', 'C++', 'Java (basics)', 'JavaScript'] },
    { cat: '⬡ DevOps & Tools', tags: ['Docker', 'Jenkins', 'Git', 'GitHub'] },
    { cat: '⬡ AI / ML', tags: ['NumPy', 'Pandas', 'Seaborn', 'Matplotlib', 'Gemini AI'] },
    { cat: '⬡ CS Fundamentals', tags: ['DSA', 'Computer Networks', 'OS', 'Agile'] },
    { cat: '⬡ Platforms', tags: ['LeetCode', 'CodeChef', 'HackerRank', 'LinkedIn'] },
  ];

  return (
    <section id="skills">
      <div className="section-label reveal">03 — Skills</div>
      <h2 className="section-title reveal">TECH ARSENAL</h2>
      <div className="skills-container reveal">
        {skillCategories.map((category, i) => (
          <div className="skill-card" key={i}>
            <div className="skill-cat">{category.cat}</div>
            {category.tags.map((tag, j) => (
              <div className="skill-tag" key={j}>{tag}</div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
