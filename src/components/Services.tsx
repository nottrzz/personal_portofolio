export const Services = () => {
  const services = [
    { num: '01', icon: '⬡', title: 'UI/UX Design', desc: 'Research-driven design. Wireframes, prototypes, and pixel-perfect interfaces built in Figma with a focus on user delight and conversion.', tags: ['Figma', 'Prototyping', 'Research'] },
    { num: '02', icon: '◈', title: 'Frontend Dev', desc: 'High-performance web apps built with React / Next.js. Clean code, smooth animations, full responsiveness, and blazing-fast load times.', tags: ['React', 'Next.js', 'TypeScript'] },
    { num: '03', icon: '◉', title: 'Brand Identity', desc: 'Complete visual identity systems — logo, color system, typography, brand guidelines. Cohesive identity that communicates your story.', tags: ['Logo', 'Branding', 'Guidelines'] },
    { num: '04', icon: '▲', title: 'Motion Design', desc: 'From micro-interactions to full motion graphics. Purposeful animation that guides users and elevates the experience.', tags: ['After Effects', 'Framer', 'GSAP'] },
    { num: '05', icon: '✦', title: 'Digital Strategy', desc: 'Aligning design decisions with business goals. Competitor analysis, UX audits, and data-informed roadmaps for digital products.', tags: ['Audit', 'Strategy', 'Analytics'] },
    { num: '06', icon: '◇', title: 'Photography', desc: 'Product, editorial, and personal branding photography. Visual content that elevates your digital presence and brand story.', tags: ['Product', 'Editorial', 'Retouching'] },
  ];
  return (
    <section className="services" id="services">
      <div className="sec-label rv">Services</div>
      <h2 className="sec-title rv d1">What I <span>build</span> &amp;<br /><span className="outline">deliver</span></h2>
      <div className="services-grid">
        {services.map((s, i) => (
          <div key={s.num} className={`svc-card rv d${(i % 3) + 1}`}>
            <span className="svc-num">{s.num}</span>
            <div className="svc-icon">{s.icon}</div>
            <h3 className="svc-title">{s.title}</h3>
            <p className="svc-desc">{s.desc}</p>
            <div className="svc-tags">{s.tags.map(t => <span key={t} className="svc-tag">{t}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  );
};