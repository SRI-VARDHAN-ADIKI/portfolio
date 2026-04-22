import { useEffect, useRef } from 'react';

export default function Experience() {
  const itemsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    itemsRef.current.forEach(el => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      period: 'DEC 2024 — MAY 2025',
      role: 'Full Stack Developer',
      company: 'KL GLUG — Top Technical Club, KL University',
      desc: 'Worked as a Full Stack Developer building a multilingual AI chatbot called Conversational AI ChatBot. Contributed to prototyping, architecture design, and implementation of both frontend and backend systems for the university\'s premier technical club.',
    },
    {
      period: 'MAY 2024 — JUNE 2024',
      role: 'Frontend Developer Intern',
      company: 'NxtWave Disruptive Technologies',
      desc: 'Contributed as a Frontend Developer Intern on key production projects. Strengthened skills in programming, web-based application development, and cross-functional teamwork within a professional product environment.',
    },
  ];

  return (
    <section id="experience">
      <div className="section-label reveal">05 — Experience</div>
      <h2 className="section-title reveal">WORK HISTORY</h2>
      <div className="exp-timeline reveal">
        <div className="exp-line"></div>
        {experiences.map((exp, i) => (
          <div
            className="exp-item"
            key={i}
            ref={el => itemsRef.current[i] = el}
            style={i > 0 ? { transitionDelay: `${i * 0.2}s` } : undefined}
          >
            <div className="exp-dot"></div>
            <div className="exp-period">{exp.period}</div>
            <div className="exp-role">{exp.role}</div>
            <div className="exp-company">{exp.company}</div>
            <div className="exp-desc">{exp.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
