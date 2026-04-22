export default function Certifications() {
  const certs = [
    {
      icon: 'B2',
      name: 'Cambridge English Linguaskills — B2',
      issuer: 'Cambridge University Press & Assessment',
    },
    {
      icon: 'M',
      name: 'Meta Front-End Developer Certificate',
      issuer: 'Meta · Coursera',
    },
  ];

  return (
    <section id="certifications" style={{ paddingTop: 0 }}>
      <div className="section-label reveal">06 — Certifications</div>
      <h2 className="section-title reveal">CREDENTIALS</h2>
      <div className="cert-grid reveal">
        {certs.map((cert, i) => (
          <div className="cert-card" key={i}>
            <div className="cert-icon">{cert.icon}</div>
            <div>
              <div className="cert-name">{cert.name}</div>
              <div className="cert-issuer">{cert.issuer}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
