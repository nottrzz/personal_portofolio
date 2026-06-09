export const About = () => {
  return (
    <section className="about" id="about">
      <div className="sec-label rv">About</div>
      <h2 className="sec-title rv d1">Crafting the <span>future</span><br />of <span className="outline">digital</span></h2>
      <div className="about-grid" style={{ marginTop: '64px' }}>
        <div className="about-visual rv-l">
          <div className="about-photo-wrap px-wrap">
            <img src="https://a.top4top.io/p_3803ulwen1.png" alt="Rosizamhari" className="about-photo" />
            <div className="about-photo-overlay"></div>
          </div>
          <div className="about-tag">Rosizamhari</div>
          <div className="about-card rv">
            <span className="about-card-num">5+</span>
            <div className="about-card-text">Years of Experience</div>
          </div>
        </div>
        <div className="about-text rv-r">
          <p style={{ fontSize: '13px', fontFamily: "'Space Mono', monospace", letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--indigo-bright)', marginBottom: '16px' }}>// about_me.js</p>
          <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(26px,3.5vw,38px)', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-1px', marginBottom: '20px' }}>I turn ideas into<br /><span style={{ color: 'var(--indigo-bright)' }}>exceptional</span> digital products</h3>
          <p style={{ fontSize: '14px', fontWeight: 300, color: 'var(--muted2)', lineHeight: 1.9, marginBottom: '16px' }}>
            I'm <strong style={{ color: 'var(--text)', fontWeight: 600 }}>Rosizamhari</strong>, a multidisciplinary creative professional based in Surabaya, Indonesia. I specialize in crafting digital experiences that are both visually stunning and technically robust.
          </p>
          <p style={{ fontSize: '14px', fontWeight: 300, color: 'var(--muted2)', lineHeight: 1.9, marginBottom: '28px' }}>
            My work blends design thinking with clean engineering — from pixel-perfect UI to scalable frontend architecture. I believe every product should be fast, accessible, and unforgettable.
          </p>
          <div className="skills-list">
            {['Figma', 'React', 'Next.js', 'TypeScript', 'Tailwind', 'Motion', 'Framer', 'After Effects', 'Photography'].map(s => <span key={s} className="skill-chip">{s}</span>)}
          </div>
          <div className="code-block">
            <span>name: "Rosizamhari"</span><br />
            <span>role: "UI/UX + Frontend Dev"</span><br />
            <span>location: "Surabaya, ID"</span><br />
            <span>status: <span style={{ color: '#4ade80' }}>"available_for_hire"</span></span><br />
            <span>passion: ["design", "code", "pixels"]</span><span className="code-cursor"></span>
          </div>
        </div>
      </div>
    </section>
  );
};