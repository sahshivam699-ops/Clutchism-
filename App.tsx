import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Landing } from './components/Landing';
import { MangaPageView } from './components/MangaPageView';
import { RebirthSigil } from './components/RebirthSigil';
import { mangaPages, chapters } from './data/mangaPages';
import { loreEntries, fiveLaws } from './data/lore';
import { ViewMode } from './types';
import './styles/global.css';

function App() {
  const [entered, setEntered] = useState(false);
  const [view, setView] = useState<ViewMode>('reader');
  const [navVisible, setNavVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeLaw, setActiveLaw] = useState<number | null>(null);
  const [openLore, setOpenLore] = useState<string | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [secretToast, setSecretToast] = useState<string | null>(null);
  const sigilClicks = useRef(0);
  const hideNavTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showNav = useCallback(() => {
    setNavVisible(true);
    if (hideNavTimer.current) clearTimeout(hideNavTimer.current);
    hideNavTimer.current = setTimeout(() => setNavVisible(false), 3500);
  }, []);

  useEffect(() => {
    if (!entered) return;
    const onMove = () => showNav();
    const onScroll = () => {
      showNav();
      if (view === 'reader') {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
      }
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchstart', onMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    showNav();
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchstart', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [entered, view, showNav]);

  useEffect(() => {
    if (reducedMotion) document.body.classList.add('reduced-motion');
    else document.body.classList.remove('reduced-motion');
  }, [reducedMotion]);

  const showSecret = (msg: string) => {
    setSecretToast(msg);
    setTimeout(() => setSecretToast(null), 4500);
  };

  const handleSigilClick = () => {
    sigilClicks.current += 1;
    if (sigilClicks.current >= 5) {
      sigilClicks.current = 0;
      showSecret('SECRET LAW UNLOCKED — “Never confuse a pause with an ending.”');
    }
  };

  const handleBookClick = () => showSecret('The pages begin to fill themselves with your next move…');
  const handleBladeLongPress = () => showSecret('LAST MOVE — The Clutchblade converts failure into possibility.');

  const goToChapter = (startPage: number) => {
    setView('reader');
    setTimeout(() => {
      document.getElementById(`page-${startPage}`)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }, 100);
  };

  if (!entered) return <Landing onEnter={() => setEntered(true)} />;

  return (
    <div className="app-shell">
      {view === 'reader' && <div className="progress-bar" style={{ width: `${progress}%` }} />}

      <nav className={`main-nav ${navVisible ? 'visible' : ''}`}>
        <button className="nav-logo" onClick={() => { setView('reader'); window.scrollTo(0, 0); }}>
          <RebirthSigil size={22} />
          <span>CLUTCHISM</span>
        </button>
        <div className="nav-links">
          {([['reader', 'THE MYTH'], ['chapters', 'CHAPTERS'], ['codex', 'CODEX'], ['laws', 'THE FIVE LAWS'], ['settings', 'SETTINGS']] as [ViewMode, string][]).map(([v, label]) => (
            <button key={v} className={`nav-link ${view === v ? 'active' : ''}`} onClick={() => setView(v)}>{label}</button>
          ))}
        </div>
      </nav>

      {view === 'reader' && (
        <div className="manga-reader">
          {mangaPages.map((page) => (
            <MangaPageView key={page.id} page={page} onSigilClick={handleSigilClick} onBookClick={handleBookClick} onBladeLongPress={handleBladeLongPress} />
          ))}
          <div className="manga-page in-view" style={{ minHeight: '40vh', textAlign: 'center' }}>
            <RebirthSigil size={64} animated glowing />
            <p className="narration-box" style={{ marginTop: '2rem', color: 'var(--gold)' }}>THERE IS ALWAYS ANOTHER MOVE.</p>
            <p className="muted" style={{ marginTop: '1.5rem', fontSize: '0.85rem' }}>Volume I complete. The mythology continues.</p>
            <button className="enter-btn visible" style={{ marginTop: '2rem', opacity: 1, transform: 'none' }} onClick={() => setView('laws')}>DISCOVER THE FIVE LAWS</button>
          </div>
        </div>
      )}

      {view === 'chapters' && (
        <section className="section-page">
          <h2 className="section-title">CHAPTERS</h2>
          <p className="section-desc">Select a chapter to continue the myth.</p>
          <div className="chapter-cards">
            {chapters.map((ch) => (
              <div key={ch.id} className="chapter-card" onClick={() => goToChapter(ch.pages[0])}>
                <div className="chapter-num">CHAPTER {String(ch.id).padStart(2, '0')}</div>
                <div className="chapter-name">{ch.title}</div>
                <div className="chapter-summary">{ch.summary}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {view === 'codex' && (
        <section className="section-page">
          <h2 className="section-title">CODEX OF CLUTCHISM</h2>
          <p className="section-desc">The living encyclopedia of the myth.</p>
          <div className="codex-list">
            {loreEntries.map((entry) => (
              <div key={entry.id} className={`codex-entry ${openLore === entry.id ? 'open' : ''}`}>
                <button className="codex-header" onClick={() => setOpenLore(openLore === entry.id ? null : entry.id)}>
                  <span className="codex-header-title">{entry.title}</span>
                  <span className="codex-category">{entry.category}</span>
                </button>
                <div className="codex-body">
                  <p className="codex-desc">{entry.description}</p>
                  <ul className="codex-details">{entry.details.map((d, i) => <li key={i}>{d}</li>)}</ul>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {view === 'laws' && (
        <section className="section-page">
          <h2 className="section-title">THE FIVE LAWS</h2>
          <p className="section-desc">The axioms of Clutchism. Create. Learn. Adapt. Build. Rebuild.</p>
          <div className="laws-grid">
            {fiveLaws.map((law) => (
              <div key={law.id} className={`law-card ${activeLaw === law.id ? 'active' : ''}`} onClick={() => setActiveLaw(activeLaw === law.id ? null : law.id)}>
                <div className="law-roman">{law.roman}</div>
                <div className="law-title">{law.title}</div>
                <div className="law-short">{law.short}</div>
                <div className="law-explanation">{law.explanation}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {view === 'settings' && (
        <section className="section-page">
          <h2 className="section-title">SETTINGS</h2>
          <p className="section-desc">Shape the experience.</p>
          <div className="settings-group">
            <span className="settings-label">AUDIO</span>
            <div className="toggle-row">
              <span className="toggle-label">Ambient sound</span>
              <button className={`toggle-btn ${soundOn ? 'on' : ''}`} onClick={() => setSoundOn(!soundOn)} aria-label="Toggle sound" />
            </div>
          </div>
          <div className="settings-group">
            <span className="settings-label">MOTION</span>
            <div className="toggle-row">
              <span className="toggle-label">Reduced motion</span>
              <button className={`toggle-btn ${reducedMotion ? 'on' : ''}`} onClick={() => setReducedMotion(!reducedMotion)} aria-label="Toggle reduced motion" />
            </div>
          </div>
          <div className="settings-group" style={{ marginTop: '3rem' }}>
            <span className="settings-label">ABOUT</span>
            <p className="section-desc" style={{ textAlign: 'left', marginTop: '0.5rem' }}>
              THE CLUTCHISM — Volume I: The God Who Rebuilds.<br />An interactive mythology.<br /><br />CREATE. LEARN. ADAPT. BUILD. REBUILD.
            </p>
          </div>
        </section>
      )}

      <nav className="mobile-nav">
        {([['reader', 'Myth'], ['chapters', 'Ch.'], ['codex', 'Codex'], ['laws', 'Laws'], ['settings', 'Set']] as [ViewMode, string][]).map(([v, label]) => (
          <button key={v} className={`mobile-nav-btn ${view === v ? 'active' : ''}`} onClick={() => setView(v)}>{label}</button>
        ))}
      </nav>

      <div className={`secret-toast ${secretToast ? 'show' : ''}`}>{secretToast}</div>
    </div>
  );
}

export default App;
