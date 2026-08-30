import React, { useState, useEffect } from 'react';
import { RebirthSigil } from './RebirthSigil';

interface Props { onEnter: () => void; }

export const Landing: React.FC<Props> = ({ onEnter }) => {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const t = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => setPhase(2), 2200),
      setTimeout(() => setPhase(3), 3800),
      setTimeout(() => setPhase(4), 5400),
      setTimeout(() => setPhase(5), 7000),
      setTimeout(() => setPhase(6), 8200),
    ];
    return () => t.forEach(clearTimeout);
  }, []);

  return (
    <div className="landing">
      <div className="atmosphere" style={{ opacity: phase >= 1 ? 0.6 : 0, transition: 'opacity 2s' }} />
      <div className="landing-content">
        <div style={{ marginBottom: '2.5rem', opacity: phase >= 1 ? 1 : 0, transform: phase >= 1 ? 'scale(1)' : 'scale(0.7)', transition: 'opacity 2s ease, transform 2s cubic-bezier(0.22,1,0.36,1)' }}>
          <RebirthSigil size={100} animated glowing={phase >= 1} />
        </div>
        <p className={`landing-text ${phase >= 2 ? 'visible' : ''}`}>EVERYTHING FALLS.</p>
        <p className={`landing-text ${phase >= 3 ? 'visible' : ''}`} style={{ marginTop: '0.8rem' }}>SOMETHING ALWAYS REMAINS.</p>
        <p className={`landing-text ${phase >= 4 ? 'visible' : ''}`} style={{ marginTop: '0.8rem' }}>THE NEXT MOVE.</p>
        <h1 className={`landing-title ${phase >= 5 ? 'visible' : ''}`}>THE CLUTCHISM</h1>
        <p className={`landing-subtitle ${phase >= 6 ? 'visible' : ''}`}>THE GOD WHO REBUILDS</p>
        <button className={`enter-btn ${phase >= 6 ? 'visible' : ''}`} onClick={onEnter} aria-label="Enter the myth">ENTER THE MYTH</button>
      </div>
    </div>
  );
};
