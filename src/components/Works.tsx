import { useState } from 'react';

export const Works = () => {
  const [filter, setFilter] = useState('All');
  const projects = [
    { cat: 'UI/UX Design', name: 'E-Commerce Platform Redesign', tags: ['Figma', 'React', 'Tailwind'], img: 'https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=900&q=80' },
    { cat: 'Brand Identity', name: 'Tech Startup Brand System', tags: ['Figma', 'Branding'], img: 'https://images.unsplash.com/photo-1545665277-5937489579f2?w=600&q=80' },
    { cat: 'Frontend Dev', name: 'SaaS Dashboard App', tags: ['Next.js', 'TypeScript'], img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80' },
    { cat: 'Mobile Design', name: 'Finance App UI Kit', tags: ['Figma', 'Prototyping'], img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&q=80' },
    { cat: 'Motion Design', name: 'Brand Animation Series', tags: ['After Effects', 'Lottie'], img: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=600&q=80' },
    { cat: 'Photography', name: 'Editorial Campaign Shoot', tags: ['Photography', 'Lightroom'], img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80' },
    { cat: 'UI/UX + Dev', name: 'Analytics Platform', tags: ['React', 'D3.js', 'API'], img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80' },
  ];
  const filtered = filter === 'All' ? projects : projects.filter(p => p.cat.includes(filter));
  return (
    <section className="works" id="works">
      <div className="works-head">
        <div>
          <div className="sec-label rv">Portfolio</div>
          <h2 className="sec-title rv d1">Selected <span>works</span></h2>
        </div>
        <div className="works-filters rv">
          {['All', 'Design', 'Dev', 'Brand'].map(f => (
            <button key={f} className={`wf-btn ${filter === f ? 'on' : ''}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
      </div>
      <div className="works-grid">
        {filtered.map((proj, idx) => (
          <div key={idx} className={`work-card rv d${(idx % 3) + 1}`}>
            <div className="work-arrow">↗</div>
            <div className="work-img-box">
              <div className="work-ph">Project {idx + 1}</div>
              <img src={proj.img} alt="" className="work-img" loading="lazy" />
            </div>
            <div className="work-ov">
              <span className="work-cat">{proj.cat}</span>
              <div className="work-name">{proj.name}</div>
              <div className="work-tech">{proj.tags.map(t => <span key={t} className="tech-badge">{t}</span>)}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};