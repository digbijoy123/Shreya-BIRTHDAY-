import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig, photos } from './config';
import './styles.css';

const floaties = ['♡', '✿', '✧', '୨୧', '♥', '⋆'];

function Countdown() {
  const getTime = () => {
    const diff = new Date(siteConfig.birthdayDate).getTime() - Date.now();
    if (diff <= 0) return null;
    return { days: Math.floor(diff / 86400000), hours: Math.floor(diff / 3600000) % 24, minutes: Math.floor(diff / 60000) % 60, seconds: Math.floor(diff / 1000) % 60 };
  };
  const [time, setTime] = useState(getTime);
  useEffect(() => { const id = setInterval(() => setTime(getTime()), 1000); return () => clearInterval(id); }, []);
  if (!time) return <p className="countdown-done">Today is all about you. Happy birthday, Shreya! ♡</p>;
  return <div className="timer" aria-label="Countdown to birthday">{Object.entries(time).map(([unit, value]) => <div className="time-unit" key={unit}><strong>{String(value).padStart(2, '0')}</strong><span>{unit}</span></div>)}</div>;
}

function App() {
  const [opened, setOpened] = useState(false);
  const [activePhoto, setActivePhoto] = useState(null);
  const [giftOpen, setGiftOpen] = useState(false);
  const [popped, setPopped] = useState([]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setActivePhoto(null);
      if (activePhoto !== null && event.key === 'ArrowRight') setActivePhoto((activePhoto + 1) % photos.length);
      if (activePhoto !== null && event.key === 'ArrowLeft') setActivePhoto((activePhoto - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePhoto]);

  const popSticker = (i) => setPopped((old) => old.includes(i) ? old : [...old, i]);

  return <main>
    <div className="paper-grain" aria-hidden="true" />
    <nav className="topbar"><a href="#top" className="brand">little love note <span>♡</span></a><a href="#memories">our memories</a></nav>
    <section className="hero section" id="top">
      <div className="hero-spark spark-a">✧</div><div className="hero-spark spark-b">♡</div><div className="hero-spark spark-c">୨୧</div>
      <p className="eyebrow">A tiny birthday surprise</p>
      <h1>For my favourite<br/><em>person</em></h1>
      <p className="hero-sub">{siteConfig.greeting}</p>
      <div className="heart-stage">
        <motion.div className="heart-wrap" animate={opened ? { scale: 0.82, opacity: 0.12, rotate: -12 } : { scale: 1, opacity: 1 }} transition={{ duration: .6 }}>
          <svg viewBox="0 0 220 190" className="big-heart" role="img" aria-label="Pink heart"><path d="M110 174C94 159 22 111 22 59 22 28 44 12 72 12c18 0 31 10 38 25 8-15 22-25 40-25 28 0 49 16 49 47 0 52-72 100-89 115Z" fill="#f58ca9" stroke="#bd5477" strokeWidth="3"/><path d="M57 42c10-13 28-15 41-8" fill="none" stroke="#ffdce6" strokeWidth="7" strokeLinecap="round"/></svg>
        </motion.div>
        {!opened && <motion.button className="arrow-button" onClick={() => setOpened(true)} whileHover={{ y: -5, scale: 1.06 }} whileTap={{ scale: .94 }} aria-label="Pop the heart and reveal the message"><span>➶</span><small>tap the arrow</small></motion.button>}
        <AnimatePresence>{opened && <motion.div className="reveal-name" initial={{ opacity: 0, scale: .5, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: 'spring', stiffness: 150, damping: 12 }}><span>♡</span><strong>{siteConfig.herName}</strong><span>♡</span></motion.div>}</AnimatePresence>
      </div>
      <a className="scroll-cue" href="#note">scroll a little <span>↓</span></a>
    </section>
    <section className="note-section section" id="note">
      <div className="tape tape-one"/><div className="note-card">
        <span className="tiny-label">a note, just for you</span>
        <h2>Dear {siteConfig.herName},</h2>
        <p>{siteConfig.note}</p>
        <div className="signature">always, with love <span>♡</span></div>
      </div>
      <span className="margin-doodle">✿</span>
    </section>
    <section className="sticker-section section">
      <p className="eyebrow">a little something to play with</p><h2>Pick a little <em>happy</em></h2>
      <p className="muted">Tap the stickers. They’re all cheering for you.</p>
      <div className="sticker-board">{floaties.map((item, i) => <motion.button key={i} className={`sticker sticker-${i} ${popped.includes(i) ? 'is-popped' : ''}`} onClick={() => popSticker(i)} whileHover={{ rotate: i % 2 ? 12 : -12, scale: 1.16 }} whileTap={{ scale: .8 }} aria-label={`Sticker ${i + 1}`}>{popped.includes(i) ? '✨' : item}</motion.button>)}</div>
    </section>
    <section className="gallery-section section" id="memories">
      <p className="eyebrow">little moments, big feelings</p><h2>Our tiny <em>photo album</em></h2>
      <p className="muted">Ten snapshots I’m glad we have.</p>
      <div className="photo-grid">{photos.map((photo, i) => <motion.button key={photo.src} className={`photo-card photo-${i + 1}`} onClick={() => setActivePhoto(i)} whileHover={{ y: -7, rotate: i % 2 ? 1.5 : -1.5 }} aria-label={`Open photo ${i + 1}`}><img src={photo.src} alt={photo.alt} loading="lazy"/><span className="photo-corner">♡</span></motion.button>)}</div>
    </section>
    <section className="love-section section">
      <p className="eyebrow">three things I hope you remember</p><h2>Keep these <em>close</em></h2>
      <div className="love-cards">
        <article className="love-card blush"><span>01</span><p>You make ordinary days feel a little more special.</p><b>♡</b></article>
        <article className="love-card butter"><span>02</span><p>You deserve every soft, beautiful thing life has to offer.</p><b>✿</b></article>
        <article className="love-card lilac"><span>03</span><p>I’m always rooting for you, in all the big and little things.</p><b>✧</b></article>
      </div>
    </section>
    <section className="gift-section section">
      <p className="eyebrow">one last little thing</p><h2>There’s a gift <em>for you</em></h2>
      <p className="muted">Go on. Open it.</p>
      <motion.button className={`gift-box ${giftOpen ? 'gift-open' : ''}`} onClick={() => setGiftOpen(!giftOpen)} whileHover={{ y: -6 }} whileTap={{ scale: .96 }} aria-label={giftOpen ? 'Close gift' : 'Open gift'}>
        <span className="gift-bow">୨୧</span><span className="gift-lid"/><span className="gift-body"><i/></span>
      </motion.button>
      <AnimatePresence>{giftOpen && <motion.div className="gift-message" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}><strong>Surprise! ♡</strong><p>{siteConfig.closing}</p></motion.div>}</AnimatePresence>
    </section>
    <section className="countdown-section section">
      <div className="countdown-paper"><span className="eyebrow">the big day is coming</span><h2>Counting down to <em>you</em></h2><Countdown/><p className="countdown-foot">Until then, consider this your warm-up hug. ♡</p></div>
    </section>
    <footer><span>made with a whole lot of love</span><strong>{siteConfig.herName} ♡</strong><span>and a little bit of magic</span></footer>
    <AnimatePresence>{activePhoto !== null && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActivePhoto(null)} role="dialog" aria-modal="true" aria-label="Photo viewer"><button className="lightbox-close" onClick={() => setActivePhoto(null)} aria-label="Close photo">×</button><button className="lightbox-prev" onClick={(e) => { e.stopPropagation(); setActivePhoto((activePhoto - 1 + photos.length) % photos.length); }} aria-label="Previous photo">‹</button><motion.img key={activePhoto} src={photos[activePhoto].src} alt={photos[activePhoto].alt} initial={{ scale: .94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()}/><button className="lightbox-next" onClick={(e) => { e.stopPropagation(); setActivePhoto((activePhoto + 1) % photos.length); }} aria-label="Next photo">›</button></motion.div>}</AnimatePresence>
  </main>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
