export const Testimonials = () => {
  const testimonials = [
    { stars: 5, text: "Rosizamhari delivered something beyond what I imagined. The design is stunning, the code is clean, and the whole process was seamless. Absolute professional.", name: "Ahmad Rizky", role: "CEO · Startup Indonesia", avatar: "AR" },
    { stars: 5, text: "The brand identity created for us is exactly what we needed. Rozi has a rare talent for understanding a brief and executing it with precision and creativity.", name: "Siti Wulandari", role: "Founder · Creative Agency", avatar: "SW" },
    { stars: 5, text: "Fast, professional, and incredibly talented. The website he built for us loads in under 1s and the design is converting leads 3x better than before. Highly recommended.", name: "Budi Pratama", role: "Marketing Dir · Tech Co.", avatar: "BP" },
  ];
  return (
    <section className="testi" id="testimonials">
      <div className="sec-label rv">Testimonials</div>
      <h2 className="sec-title rv d1">Client <span>reviews</span></h2>
      <div className="testi-track">
        <div className="testi-cards">
          {testimonials.map((t, i) => (
            <div key={i} className={`tc rv d${i + 1}`}>
              <div className="tc-quote">"</div>
              <div className="tc-stars">{"★".repeat(t.stars)}</div>
              <p className="tc-text">{t.text}</p>
              <div className="tc-author">
                <div className="tc-avatar">{t.avatar}</div>
                <div><div className="tc-name">{t.name}</div><div className="tc-role">{t.role}</div></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};