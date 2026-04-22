import { useEffect, useRef } from 'react';

export default function Hero() {
  const statsRef = useRef([]);

  useEffect(() => {
    statsRef.current.forEach(el => {
      if (!el) return;
      const target = parseFloat(el.dataset.target);
      const isDecimal = el.dataset.target.includes('.');
      const suffix = el.dataset.suffix || '';
      let current = 0;
      const step = target / 50;
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;
        if (current >= target) clearInterval(timer);
      }, 30);
    });
  }, []);

  const stats = [
    { target: '9.5', suffix: '', label: 'CGPA' },
    { target: '2', suffix: '+', label: 'Projects' },
    { target: '2', suffix: '', label: 'Internships' },
    { target: '8', suffix: '+', label: 'Technologies' },
  ];

  return (
    <div className="hero">
      <div className="hero-inner">
        <p className="hero-eyebrow">[ Full Stack Developer &amp; AI Enthusiast ]</p>
        <h1 className="hero-name glitch" data-text="SRI VARDHAN">
          <span className="line1">SRI VARDHAN</span>
          <span className="line2">ADIKI</span>
        </h1>
        <p className="hero-title">
          MERN Stack · AI/ML · <span>Cloud Technologies</span>
        </p>
        <p className="hero-desc">
          Computer Science undergraduate building the future one line at a time. 
          Passionate about crafting intelligent solutions and scalable systems that 
          make a real-world difference.
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn-primary">View Projects →</a>
          <a href="#contact" className="btn-secondary">Get In Touch</a>
        </div>
        <div className="hero-stats">
          {stats.map((stat, i) => (
            <div className="stat-item" key={i}>
              <div
                className="stat-num"
                ref={el => statsRef.current[i] = el}
                data-target={stat.target}
                data-suffix={stat.suffix}
              >
                0
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ORB */}
      <div className="hero-orb">
        <svg className="orb-svg" viewBox="0 0 420 420" xmlns="http://www.w3.org/2000/svg">
          <circle cx="210" cy="210" r="200" fill="none" stroke="rgba(0,245,255,0.12)" strokeWidth="1" strokeDasharray="4 8"/>
          <circle cx="210" cy="210" r="160" fill="none" stroke="rgba(180,0,255,0.12)" strokeWidth="1" strokeDasharray="2 12"/>
          <circle cx="210" cy="10" r="4" fill="rgba(0,245,255,0.6)"/>
          <circle cx="410" cy="210" r="3" fill="rgba(180,0,255,0.6)"/>
          <circle cx="210" cy="410" r="4" fill="rgba(0,255,136,0.6)"/>
          <circle cx="10" cy="210" r="3" fill="rgba(255,107,0,0.6)"/>
          <line x1="210" y1="10" x2="410" y2="210" stroke="rgba(0,245,255,0.05)" strokeWidth="1"/>
          <line x1="410" y1="210" x2="210" y2="410" stroke="rgba(0,245,255,0.05)" strokeWidth="1"/>
          <line x1="210" y1="410" x2="10" y2="210" stroke="rgba(0,245,255,0.05)" strokeWidth="1"/>
          <line x1="10" y1="210" x2="210" y2="10" stroke="rgba(0,245,255,0.05)" strokeWidth="1"/>
          <polygon points="210,80 326,145 326,275 210,340 94,275 94,145" fill="none" stroke="rgba(0,245,255,0.08)" strokeWidth="1"/>
        </svg>
        <div className="orb-core">
          <div className="orb-initials">SVA</div>
        </div>
      </div>

      <div className="scroll-indicator">
        <span className="scroll-line"></span>
        SCROLL TO EXPLORE
      </div>
    </div>
  );
}
