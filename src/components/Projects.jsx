import { useEffect, useRef } from 'react';

export default function Projects() {
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach(card => {
      if (!card) return;

      const handleMouseMove = (e) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        const rx = -(y / r.height) * 8;
        const ry = (x / r.width) * 8;
        card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`;
      };

      const handleMouseLeave = () => {
        card.style.transform = '';
      };

      card.addEventListener('mousemove', handleMouseMove);
      card.addEventListener('mouseleave', handleMouseLeave);

      // Cleanup stored on the element
      card._cleanup = () => {
        card.removeEventListener('mousemove', handleMouseMove);
        card.removeEventListener('mouseleave', handleMouseLeave);
      };
    });

    return () => {
      cardsRef.current.forEach(card => {
        if (card && card._cleanup) card._cleanup();
      });
    };
  }, []);

  const projects = [
    {
      num: 'PROJECT // 001',
      name: 'NxtChapter — AI Learning Platform',
      desc: 'A comprehensive AI-powered learning platform featuring video courses, an interactive coding workspace, and an intelligent tutor that dynamically adjusts quiz difficulty to each student\'s proficiency level. Real-time live chat support via Socket.io.',
      stack: ['React.js', 'Node.js', 'MySQL', 'Gemini AI', 'Socket.io'],
      link: '#',
    },
    {
      num: 'PROJECT // 002',
      name: 'Expense Tracker — MERN App',
      desc: 'A full-featured expense management application enabling users to efficiently track, categorize, and visualize their spending. Features rich data visualization with Chart.js and secure JWT-based authentication for seamless multi-session use.',
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Chart.js', 'JWT'],
      link: '#',
    },
  ];

  return (
    <section id="projects">
      <div className="section-label reveal">04 — Projects</div>
      <h2 className="section-title reveal">FEATURED WORK</h2>
      <div className="projects-grid">
        {projects.map((project, i) => (
          <div
            className="project-card reveal"
            key={i}
            ref={el => cardsRef.current[i] = el}
            style={i > 0 ? { transitionDelay: `${i * 0.15}s` } : undefined}
          >
            <div className="project-accent"></div>
            <div className="project-num">{project.num}</div>
            <div className="project-name">{project.name}</div>
            <div className="project-desc">{project.desc}</div>
            <div className="project-stack">
              {project.stack.map((tag, j) => (
                <span className="stack-tag" key={j}>{tag}</span>
              ))}
            </div>
            <a href={project.link} className="project-link">View Project →</a>
          </div>
        ))}
      </div>
    </section>
  );
}
