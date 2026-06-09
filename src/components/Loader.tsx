import { useEffect, useState } from 'react';

export const Loader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let n = 0;
    const interval = setInterval(() => {
      n += Math.random() * 15;
      if (n > 99) n = 99;
      setProgress(Math.floor(n));
      if (n >= 99) {
        clearInterval(interval);
        setTimeout(() => {
          setProgress(100);
          setTimeout(() => {
            setVisible(false);
            onComplete();
          }, 300);
        }, 200);
      }
    }, 60);
    return () => clearInterval(interval);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0, background: '#030305', zIndex: 99999,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '32px'
    }}>
      <div style={{ fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: '#6B6A85' }}>Initializing Portfolio</div>
      <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(28px,5vw,48px)', fontWeight: 800, letterSpacing: '-1px', color: '#fff' }}>
        Rosi<span style={{ color: '#4A2FCC' }}>zamhari</span>
      </div>
      <div style={{ width: 'min(300px,80vw)', height: '2px', background: 'rgba(255,255,255,0.06)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ height: '100%', background: 'linear-gradient(90deg, #341BAC, #4A2FCC)', width: `${progress}%`, transition: 'width 0.05s' }} />
      </div>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: '#4A2FCC', letterSpacing: '3px' }}>{progress}%</div>
    </div>
  );
};