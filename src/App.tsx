import { useState, useEffect } from 'react';
import { Loader } from './components/Loader';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Ticker } from './components/Ticker';
import { About } from './components/About';
import { Services } from './components/Services';
import { Works } from './components/Works';
import { TechStack } from './components/TechStack';
import { Testimonials } from './components/Testimonials';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import './App.css'; // atau index.css

function App() {
  const [loading, setLoading] = useState(true);

  // Scroll reveal observer
  useEffect(() => {
    if (loading) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('on');
          if (entry.target.querySelectorAll) {
            entry.target.querySelectorAll('.si-bar-fill').forEach((bar: Element) => {
              const w = (bar as HTMLElement).dataset.w;
              if (w) setTimeout(() => { (bar as HTMLElement).style.width = `${w}%`; }, 300);
            });
          }
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.rv, .rv-l, .rv-r').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [loading]);

  // Parallax for about photo
  useEffect(() => {
    if (loading) return;
    const aboutWrap = document.querySelector('.about-photo-wrap') as HTMLElement;
    const handleScroll = () => {
      if (aboutWrap) {
        const rect = aboutWrap.getBoundingClientRect();
        const progress = (window.innerHeight / 2 - rect.top) / window.innerHeight;
        const y = progress * -40;
        aboutWrap.style.transform = `translateY(${y}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loading]);

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}
      {!loading && (
        <>
          <CustomCursor />
          <Header />
          <main>
            <Hero />
            <Ticker />
            <About />
            <Services />
            <Works />
            <TechStack />
            <Testimonials />
            <Experience />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}

export default App;
