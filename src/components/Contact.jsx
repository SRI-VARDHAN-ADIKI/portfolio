import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic can be added here
    alert('Message sent! Thank you for reaching out.');
    setFormData({ name: '', email: '', message: '' });
  };

  const links = [
    { icon: '✉', text: '2300033389cseelge@gmail.com', href: 'mailto:2300033389cseelge@gmail.com' },
    { icon: '☎', text: '+91 78421 40329', href: 'tel:+917842140329' },
    { icon: 'in', text: 'LinkedIn Profile', href: '#' },
    { icon: '</>', text: 'GitHub Profile', href: '#' },
    { icon: '⌨', text: 'LeetCode · CodeChef', href: '#' },
  ];

  return (
    <section id="contact">
      <div className="section-label reveal">07 — Contact</div>
      <h2 className="section-title reveal">LET'S CONNECT</h2>
      <div className="contact-grid reveal">
        <div className="contact-info">
          <p className="contact-text">
            I'm currently open to internships, collaborations, and exciting projects. 
            Whether you have a question or just want to say hello — my inbox is always open.
          </p>
          {links.map((link, i) => (
            <a href={link.href} className="contact-link" key={i}>
              <div className="contact-link-icon">{link.icon}</div>
              {link.text}
            </a>
          ))}
        </div>
        <div className="contact-form-area">
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <input
                type="text"
                className="form-input"
                placeholder="YOUR NAME"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-row">
              <input
                type="email"
                className="form-input"
                placeholder="YOUR EMAIL"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className="form-row">
              <textarea
                className="form-textarea"
                placeholder="YOUR MESSAGE"
                name="message"
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>
            <button type="submit" className="form-submit">SEND MESSAGE →</button>
          </form>
        </div>
      </div>
    </section>
  );
}
