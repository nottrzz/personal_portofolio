import { useEffect } from 'react';

export const TechStack = () => {
  useEffect(() => {
    const vis = document.querySelector('.stack-visual');
    if (!vis) return;
    const existing = vis.querySelectorAll('.sv-orbit-dot, .sv-label');
    existing.forEach(el => el.remove());
    const labels = ['Figma', 'React', 'CSS', 'Motion', 'Brand', 'Photo'];
    const angles = [0, 60, 120, 180, 240, 300];
    const radius = 158;
    labels.forEach((lbl, i) => {
      const angle = (angles[i] - 90) * Math.PI / 180;
      const cx = 50 + radius / 4.4 * Math.cos(angle);
      const cy = 50 + radius / 4.4 * Math.sin(angle);
      const dot = document.createElement('div');
      dot.className = 'sv-orbit-dot';
      dot.style.cssText = `position:absolute;width:10px;height:10px;background:var(--indigo-bright);border-radius:50%;left:${cx}%;top:${cy}%;transform:translate(-50%,-50%);z-index:3;box-shadow:0 0 10px var(--indigo-bright)`;
      const labelEl = document.createElement('div');
      labelEl.className = 'sv-label';
      const lx = cx + (cx > 50 ? 3 : -3);
      labelEl.style.cssText = `position:absolute;font-family:Space Mono,monospace;font-size:9px;letter-spacing:1px;text-transform:uppercase;color:var(--muted2);white-space:nowrap;left:${lx}%;top:${cy - 3}%;transform:translate(${cx > 50 ? '0' : '-100%'},0);z-index:4`;
      labelEl.textContent = lbl;
      vis.appendChild(dot);
      vis.appendChild(labelEl);
    });
  }, []);

  return (
    <section className="stack-section" id="stack">
      <div className="sec-label rv">Tech Stack</div>
      <h2 className="sec-title rv d1"><span>Tools</span> &amp; <span className="outline">technologies</span></h2>
      <div className="stack-inner">
        <div className="stack-list rv-l">
          {[
            { name: 'Figma', sub: 'UI Design Tool', w: 95 },
            { name: 'React / Next.js', sub: 'Frontend Framework', w: 90 },
            { name: 'TypeScript', sub: 'Type Safety', w: 85 },
            { name: 'Tailwind CSS', sub: 'Styling System', w: 92 },
            { name: 'After Effects', sub: 'Motion Design', w: 78 },
            { name: 'Framer Motion', sub: 'Web Animation', w: 82 },
          ].map((item, idx) => (
            <div key={idx} className="stack-item">
              <span className="si-num">{(idx + 1).toString().padStart(2, '0')}</span>
              <div className="si-name">{item.name}<small>{item.sub}</small></div>
              <div className="si-bar"><div className="si-bar-fill" data-w={item.w}></div></div>
              <span className="si-pct">{item.w}%</span>
            </div>
          ))}
        </div>
        <div className="stack-visual rv-r">
          <div className="sv-ring"></div>
          <div className="sv-ring"></div>
          <div className="sv-ring"></div>
          <div className="sv-ring"></div>
          <div className="sv-center">DEV</div>
        </div>
      </div>
    </section>
  );
};