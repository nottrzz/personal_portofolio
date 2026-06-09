import { useState } from 'react';

export const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section className="contact" id="contact">
      <div className="sec-label rv">Contact</div>
      <h2 className="sec-title rv d1">Let's build<br /><span>something great</span></h2>
      <div className="contact-grid">
        <div className="contact-left rv-l">
          <h3>Have a project in mind? Let's talk.</h3>
          <p>I'm currently available for freelance and contract work. Whether you need a full product build, a design overhaul, or just a second opinion — I'd love to hear from you.</p>
          <div className="contact-items">
            <a href="mailto:hello@rosizamhari.com" className="contact-item"><div className="ci-icon">✉</div><div><span className="ci-label">Email</span><span className="ci-val">hello@rosizamhari.com</span></div></a>
            <a href="https://wa.me/6281234567890" className="contact-item"><div className="ci-icon">◈</div><div><span className="ci-label">WhatsApp</span><span className="ci-val">+62 812 3456 7890</span></div></a>
            <a href="#" className="contact-item"><div className="ci-icon">⌖</div><div><span className="ci-label">Location</span><span className="ci-val">Surabaya, East Java, Indonesia</span></div></a>
            <a href="#" className="contact-item"><div className="ci-icon">▲</div><div><span className="ci-label">Instagram</span><span className="ci-val">@rosizamhari</span></div></a>
          </div>
        </div>
        <div className="form-wrap rv-r">
          {!submitted ? (
            <div>
              <div className="f-row">
                <div className="fg"><label className="fl">First Name</label><input type="text" className="fi" placeholder="Ahmad" /></div>
                <div className="fg"><label className="fl">Last Name</label><input type="text" className="fi" placeholder="Rizky" /></div>
              </div>
              <div className="fg"><label className="fl">Email Address</label><input type="email" className="fi" placeholder="ahmad@example.com" /></div>
              <div className="fg"><label className="fl">Project Type</label><input type="text" className="fi" placeholder="UI/UX Design, Branding, Web Dev..." /></div>
              <div className="fg"><label className="fl">Budget Range</label><input type="text" className="fi" placeholder="Rp 5jt – Rp 50jt+" /></div>
              <div className="fg"><label className="fl">Project Brief</label><textarea className="ft" placeholder="Tell me about your vision, goals, and timeline..."></textarea></div>
              <button className="form-btn" onClick={() => setSubmitted(true)}>Send Message →</button>
            </div>
          ) : (
            <div className="form-success" style={{ display: 'block' }}>
              <div style={{ fontSize: '32px', marginBottom: '16px', color: 'var(--indigo-bright)' }}>✓</div>
              Message received!<br />
              <span style={{ color: 'var(--muted)', fontSize: '10px', marginTop: '8px', display: 'block' }}>I'll get back to you within 24 hours.</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};