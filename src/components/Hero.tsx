import { useEffect, useRef } from 'react';

export const Hero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0, H = 0;
    let particles: Array<{ x: number; y: number; vx: number; vy: number; r: number; o: number }> = [];
    let mouse = { x: 0, y: 0 };
    let animId: number;

    const resize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
      const count = Math.floor((W * H) / 12000);
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          r: Math.random() * 1.5 + 0.5,
          o: Math.random() * 0.6 + 0.1,
        });
      }
    };

    const draw = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          p.vx += (dx / dist) * 0.02;
          p.vy += (dy / dist) * 0.02;
        }
        const sp = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (sp > 1) {
          p.vx /= sp;
          p.vy /= sp;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(74,47,204,${p.o})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const ex = p.x - q.x;
          const ey = p.y - q.y;
          const ed = Math.sqrt(ex * ex + ey * ey);
          if (ed < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(52,27,172,${0.15 * (1 - ed / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', handleMouseMove);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section className="hero" id="home">
      {/* <div> */}
        <div className="hero-canvas"><canvas ref={canvasRef} id="heroCanvas" style={{ width: '100%', height: '100%', display: 'block' }} /></div>
      <div className="hero-line"></div>
      <div className="hero-content">
        <div className="hero-badge">Available for Projects</div>
        <h1 className="hero-h1">
          <div className="line"><span className="word w1">Rosi</span> <span className="word w2 outline">Zamhari</span></div>
        </h1>
        <p className="hero-sub">UI/UX Designer &amp; Frontend Developer building pixel-perfect, high-performance digital experiences that drive results and leave a lasting impression.</p>
        <div className="hero-actions">
          <a href="#works" className="btn-primary">View Portfolio <span>→</span></a>
          <a href="#contact" className="btn-ghost">Start Project <span>↗</span></a>
        </div>
        {/* <div className="hero-metrics">
          <div className="metric-item"><span className="metric-num">3<span>+</span></span><span className="metric-label">Years Exp</span></div>
          <div className="metric-item"><span className="metric-num">30<span>+</span></span><span className="metric-label">Projects</span></div>
          <div className="metric-item"><span className="metric-num">30<span>+</span></span><span className="metric-label">Clients</span></div>
          <div className="metric-item"><span className="metric-num">100<span>%</span></span><span className="metric-label">Satisfaction</span></div>
        </div> */}
      </div>
      <div className="hero-scroll">
        <div className="scroll-anim"><div className="scroll-dot"></div></div>
        Scroll Down
      </div>
      {/* </div> */}
      {/* <div>
        <Lanyard position={[0, 0, 30]} gravity={[0, -40, 0]} transparent />
      </div> */}
      
    </section>
  );
};