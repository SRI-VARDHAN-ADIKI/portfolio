export default function About() {
  const details = [
    { label: 'Location:', value: 'Vijayawada, India' },
    { label: 'University:', value: 'KL University' },
    { label: 'Degree:', value: 'B.Tech CSE (2023–2027)' },
    { label: 'CGPA:', value: '9.5 / 10.0' },
    { label: 'Email:', value: '2300033389cseelge@gmail.com' },
    { label: 'Phone:', value: '+91 78421 40329' },
  ];

  return (
    <section id="about">
      <div className="section-label">01 — About Me</div>
      <h2 className="section-title reveal">WHO I AM</h2>
      <div className="about-grid reveal">
        <div className="about-visual">
          <div className="about-hexagon">
            <div className="about-code">
              {'> const developer = {'}<br/>
              {'  name: "Sri Vardhan",'}<br/>
              {'  stack: "MERN",'}<br/>
              {'  gpa: 9.5,'}<br/>
              {'  passion: "AI/ML",'}<br/>
              {'  status: "available"'}<br/>
              {'};'}
            </div>
          </div>
        </div>
        <div className="about-text">
          <p>
            I'm a Computer Science undergraduate at KL University, Vijayawada, with a strong passion for 
            building applications that solve real problems. With a CGPA of 9.5, I combine academic 
            excellence with hands-on development experience.
          </p>
          <p>
            My expertise spans the full MERN stack — from crafting pixel-perfect frontends to designing 
            robust, scalable backends. I'm also deeply interested in the intersection of AI and web technology.
          </p>
          <div style={{ marginTop: '32px' }}>
            {details.map((d, i) => (
              <div className="about-detail" key={i}>
                <div className="about-detail-dot"></div>
                <span>{d.label}</span>&nbsp;{d.value}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
