import { useEffect, useState } from 'react';

export const Header = () => {
  const [stuck, setStuck] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setStuck(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <nav className={stuck ? 'stuck' : ''} style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, padding: '24px 5%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'all 0.4s', background: stuck ? 'rgba(3,3,5,0.85)' : 'transparent', backdropFilter: stuck ? 'blur(20px)' : 'none', borderBottom: stuck ? '1px solid var(--border)' : 'none' }}>
        <a href="#" className="nav-brand" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}><span></span>ROSIZAMHARI</a>
        <ul className="nav-links">
          <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about'); }}>About</a></li>
          <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollTo('services'); }}>Services</a></li>
          <li><a href="#works" onClick={(e) => { e.preventDefault(); scrollTo('works'); }}>Works</a></li>
          <li><a href="#experience" onClick={(e) => { e.preventDefault(); scrollTo('experience'); }}>Experience</a></li>
          <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}>Contact</a></li>
        </ul>
        <button className="nav-hire" onClick={() => scrollTo('contact')}>Hire Me</button>
        <button className={`burger ${mobileOpen ? 'open' : ''}`} onClick={() => setMobileOpen(!mobileOpen)}>
          <span></span><span></span><span></span>
        </button>
      </nav>
      <div className={`mob-menu ${mobileOpen ? 'open' : ''}`}>
        <a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about'); }}>About</a>
        <a href="#services" onClick={(e) => { e.preventDefault(); scrollTo('services'); }}>Services</a>
        <a href="#works" onClick={(e) => { e.preventDefault(); scrollTo('works'); }}>Works</a>
        <a href="#experience" onClick={(e) => { e.preventDefault(); scrollTo('experience'); }}>Experience</a>
        <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}>Contact</a>
      </div>
    </>
  );
};