import { useEffect } from 'react';

export const CustomCursor = () => {
  useEffect(() => {
    const cur = document.getElementById('cur');
    const cur2 = document.getElementById('cur2');
    const cur3 = document.getElementById('cur3');
    let cx = 0, cy = 0;
    let c2x = 0, c2y = 0;
    let c3x = 0, c3y = 0;

    const onMouseMove = (e: MouseEvent) => {
      cx = e.clientX;
      cy = e.clientY;
      if (cur) cur.style.transform = `translate(${cx - 4}px, ${cy - 4}px)`;
    };

    const animate = () => {
      c2x += (cx - c2x) * 0.14;
      c2y += (cy - c2y) * 0.14;
      c3x += (cx - c3x) * 0.07;
      c3y += (cy - c3y) * 0.07;
      if (cur2) cur2.style.transform = `translate(${c2x - 16}px, ${c2y - 16}px)`;
      if (cur3) cur3.style.transform = `translate(${c3x - 32}px, ${c3y - 32}px)`;
      requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', onMouseMove);
    animate();

    const addHover = () => document.body.classList.add('cursor-hover');
    const removeHover = () => document.body.classList.remove('cursor-hover');
    const interactive = document.querySelectorAll('a, button, .work-card, .svc-card, .tc, .stack-item');
    interactive.forEach(el => {
      el.addEventListener('mouseenter', addHover);
      el.addEventListener('mouseleave', removeHover);
    });

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      interactive.forEach(el => {
        el.removeEventListener('mouseenter', addHover);
        el.removeEventListener('mouseleave', removeHover);
      });
    };
  }, []);

  return (
    <>
      <div id="cur" style={{ width: '8px', height: '8px', background: '#4A2FCC', borderRadius: '50%', position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 9999, transition: 'transform 0.08s', mixBlendMode: 'screen' }} />
      <div id="cur2" style={{ width: '32px', height: '32px', border: '1px solid rgba(74,47,204,0.6)', borderRadius: '50%', position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 9998, transition: 'all 0.25s cubic-bezier(0.23,1,0.32,1)' }} />
      <div id="cur3" style={{ width: '64px', height: '64px', border: '1px solid rgba(74,47,204,0.15)', borderRadius: '50%', position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 9997, transition: 'all 0.4s cubic-bezier(0.23,1,0.32,1)' }} />
    </>
  );
};