import React, { useRef, useEffect, useState } from 'react';
import { MangaPage } from '../types';
import { RebirthSigil } from './RebirthSigil';

interface Props {
  page: MangaPage;
  onSigilClick?: () => void;
  onBookClick?: () => void;
  onBladeLongPress?: () => void;
}

export const MangaPageView: React.FC<Props> = ({ page, onSigilClick, onBookClick, onBladeLongPress }) => {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [bladePress, setBladePress] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.25 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const bgClass = `bg-${page.background || 'void'}`;
  const showSigil = ['sigil-glow', 'sigil-behind', 'sigil-activate', 'manuscript-text', 'ascension'].includes(page.background || '');
  const showBlade = ['blade-appear', 'blade-raised', 'cut-finality'].includes(page.background || '');
  const showCharacter = ['human-room-intro', 'cluttered-room', 'transformation', 'ascension', 'celestial-city', 'return-mortal', 'desk-return'].includes(page.background || '');
  const showBook = page.background === 'blank-book' || page.id === 36;

  return (
    <article ref={ref} className={`manga-page ${bgClass} ${inView ? 'in-view' : ''}`} data-page={page.id} id={`page-${page.id}`}>
      <div className="atmosphere" />
      <span className="page-number">P. {String(page.id).padStart(2, '0')}</span>
      <div className="chapter-label">CH. {String(page.chapter).padStart(2, '0')} — {page.chapterTitle}</div>

      {showSigil && (
        <div style={{ marginBottom: '1.5rem' }}>
          <RebirthSigil size={page.id === 25 || page.id === 45 ? 110 : 72} animated={inView} glowing={inView} onClick={onSigilClick} />
        </div>
      )}

      {showCharacter && (
        <div className="visual-panel tall" style={{ marginBottom: '1.5rem' }}>
          <div className="character-silhouette"><div className="character-coat" /></div>
        </div>
      )}

      {showBlade && (
        <div className="visual-panel focus" style={{ marginBottom: '1.5rem', cursor: 'pointer' }}
          onPointerDown={() => {
            setBladePress(true);
            const t = setTimeout(() => { onBladeLongPress?.(); setBladePress(false); }, 800);
            const up = () => { clearTimeout(t); setBladePress(false); window.removeEventListener('pointerup', up); };
            window.addEventListener('pointerup', up);
          }}>
          <div className="clutchblade" style={{ filter: bladePress ? 'drop-shadow(0 0 12px rgba(201,162,39,0.7))' : undefined, transition: 'filter 0.3s' }} />
        </div>
      )}

      {showBook && (
        <div className="visual-panel" style={{ marginBottom: '1.5rem', cursor: 'pointer', maxWidth: 280 }} onClick={onBookClick}>
          <div style={{ width: '70%', height: '80%', border: '1px solid rgba(201,162,39,0.35)', background: 'linear-gradient(180deg, #1a1510, #0e0c0a)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: '0.55rem', letterSpacing: '0.15em', color: 'var(--gold-dim)', textAlign: 'center', padding: '0.5rem' }}>
            THE BOOK OF<br />YOUR NEXT MOVE
          </div>
        </div>
      )}

      {page.type === 'title' && (
        <>
          <h2 className="page-title">{page.title}</h2>
          {page.subtitle && <p className="page-subtitle">{page.subtitle}</p>}
        </>
      )}

      {page.narration && page.narration.length > 0 && page.narration[0] && (
        <div className="narration-box">
          {page.narration.map((line, i) => (
            <p key={i} style={{ marginBottom: i < page.narration!.length - 1 ? '0.75rem' : 0 }}>{line}</p>
          ))}
        </div>
      )}

      {page.dialogue?.map((d, i) => (
        <div key={i} className={`dialogue-block ${d.side || 'left'}`}>
          <div className="speaker">{d.speaker}</div>
          <div className="speech-bubble">{d.text}</div>
        </div>
      ))}

      {!showSigil && !showCharacter && !showBlade && !showBook && page.type === 'cinematic' && (
        <div className="visual-panel" style={{ opacity: 0.7 }}>
          <div style={{ width: '60%', height: '2px', background: 'linear-gradient(90deg, transparent, var(--gold-dim), transparent)' }} />
        </div>
      )}
    </article>
  );
};
