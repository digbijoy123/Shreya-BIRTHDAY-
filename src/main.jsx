import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { siteConfig as c, photos } from './config';
import './styles.css';

const fadeUp = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: [.22,.61,.36,1] } } };
function Reveal({ children, className = '' }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: .16 }} transition={reduce ? { duration: 0 } : undefined}>{children}</motion.div>;
}
function zonedDateTimeToUtc(date, time, timeZone) {
  const [year, month, day] = date.split('-').map(Number);
  const [hour = 0, minute = 0] = time.split(':').map(Number);
  const desiredAsUtc = Date.UTC(year, month - 1, day, hour, minute, 0);
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  });
  let guess = desiredAsUtc;
  // Resolve the configured wall-clock time in its IANA timezone instead of
  // assuming a fixed UTC offset (which breaks in DST-observing timezones).
  for (let i = 0; i < 3; i += 1) {
    const parts = Object.fromEntries(formatter.formatToParts(new Date(guess)).map(p => [p.type, p.value]));
    const representedAsUtc = Date.UTC(
      Number(parts.year), Number(parts.month) - 1, Number(parts.day),
      Number(parts.hour), Number(parts.minute), Number(parts.second)
    );
    guess += desiredAsUtc - representedAsUtc;
  }
  return guess;
}
function Countdown() {
  const target = useMemo(
    () => zonedDateTimeToUtc(c.birthdayDate, c.birthdayTime, c.timeZone || 'Asia/Kolkata'),
    []
  );
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const id = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(id); }, []);
  const diff = target - now;
  if (diff <= 0) return <div className="birthday-state"><span>✿</span><h3>Today is all about you, Shreya!</h3><p>Happy Birthday, my favourite person. ♡</p></div>;
  const units = [['days', Math.floor(diff / 86400000)], ['hours', Math.floor(diff / 3600000) % 24], ['minutes', Math.floor(diff / 60000) % 60], ['seconds', Math.floor(diff / 1000) % 60]];
  return <div className="clock" role="timer" aria-label="Countdown to Shreya's birthday">{units.map(([label, value]) => <div className="clock-card" key={label}><AnimatePresence mode="popLayout"><motion.strong key={value} initial={{ y: 8, opacity: .35 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} transition={{ duration: .18 }}>{String(value).padStart(2,'0')}</motion.strong></AnimatePresence><span>{label}</span></div>)}</div>;
}
function HeartIntro({ onOpen }) {
  const [stage, setStage] = useState(0);
  const [started, setStarted] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!started || reduce) return;
    const ids = [setTimeout(() => setStage(1), 550), setTimeout(() => setStage(2), 1450), setTimeout(() => setStage(3), 2250)];
    return () => ids.forEach(clearTimeout);
  }, [started]);
  return <section className="intro" id="top">
    <div className="intro-paper" />
    <div className="intro-stamps"><span>♡ HANDMADE</span><span>12 · 12 · WITH LOVE</span></div>
    <p className="eyebrow">A tiny birthday surprise</p>
    <h1>A little world<br/><em>made for you</em></h1>
    <p className="intro-caption">{c.introSubtitle}</p>
    <div className="heart-scene">
      <motion.div className="ribbon-loop ribbon-left" animate={started ? { rotate: -18, x: -30, y: -8 } : { y: [0,-6,0] }} transition={{ duration: 2.8, repeat: started ? 0 : Infinity }} />
      <motion.div className="ribbon-loop ribbon-right" animate={started ? { rotate: 18, x: 30, y: -8 } : { y: [0,6,0] }} transition={{ duration: 2.8, repeat: started ? 0 : Infinity }} />
      <motion.div className="heart-illustration" animate={stage >= 2 ? { scale: .88, opacity: .15, rotate: -7 } : { scale: 1 }} transition={{ type: 'spring', stiffness: 120, damping: 12 }}>
        <svg viewBox="0 0 240 220" aria-hidden="true"><path d="M120 202C103 185 20 129 20 70 20 32 46 13 80 13c19 0 32 10 40 27 8-17 22-27 41-27 34 0 59 19 59 57 0 59-83 115-100 132Z" fill="#ef9db7" stroke="#bd6685" strokeWidth="3"/><path d="M58 49c11-14 29-17 43-10" fill="none" stroke="#ffe8ef" strokeWidth="8" strokeLinecap="round"/><path d="M120 37c-8 13-19 17-31 15 2 13 14 21 31 17 17 4 29-4 31-17-12 2-23-2-31-15Z" fill="#d76f91" opacity=".8"/></svg>
      </motion.div>
      <AnimatePresence>{started && stage >= 1 && <motion.div className="arrow-flight" initial={{ x: -180, y: 65, rotate: -22, opacity: 0 }} animate={{ x: 170, y: -35, rotate: -22, opacity: 1 }} transition={{ duration: .72, ease: 'easeInOut' }}>➶</motion.div>}</AnimatePresence>
      <AnimatePresence>{stage >= 2 && <><motion.div className="heart-half half-left" initial={{ x: 0, rotate: 0 }} animate={{ x: -85, rotate: -18, opacity: .8 }} transition={{ type: 'spring', stiffness: 90 }}/><motion.div className="heart-half half-right" initial={{ x: 0, rotate: 0 }} animate={{ x: 85, rotate: 18, opacity: .8 }} transition={{ type: 'spring', stiffness: 90 }}/></>}</AnimatePresence>
      <AnimatePresence>{stage >= 2 && <motion.div className="revealed-name" initial={{ opacity: 0, scale: .65, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 13 }}>{c.herName.split('').map((letter,i)=><motion.span key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i*.09 }}>{letter}</motion.span>)}</motion.div>}</AnimatePresence>
      {stage >= 2 && <div className="burst" aria-hidden="true">✧　♡　✿　⋆　♡　✧</div>}
      {!started ? <button className="arrow-trigger" onClick={() => { setStarted(true); if (reduce) setStage(3); }}><span>➶</span><small>tap to reveal</small></button> : null}
    </div>
    {stage >= 3 && <motion.button className="primary-button" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} onClick={onOpen}>Open your little surprise <span>♡</span></motion.button>}
    <div className="intro-bottom">SCROLL TO TURN THE PAGE <span>↓</span></div>
    <span className="scribble scribble-a">made with love</span><span className="scribble scribble-b">୨୧</span>
  </section>;
}
function PhotoAlbum({ onPhoto }) {
  const rail = useRef(null);
  return <div className="film-shell">
    <div className="film-label"><span>✦ THE MEMORY ROLL ✦</span><span>FRAME 01 — 12</span></div>
    <div className="film-rail" ref={rail}>
      {photos.map((p,i)=><button className="film-frame" key={i} onClick={() => p.src && onPhoto(i)} disabled={!p.src} aria-label={p.src ? 'Open photo '+(i+1) : 'Photo placeholder '+(i+1)}>
        <div className="perforations">{Array.from({length:9},(_,j)=><i key={j}/>)}</div>
        <div className="film-image">{p.src ? <img src={p.src} alt={p.caption} loading="lazy"/> : <div className="empty-photo"><span>＋</span><small>your memory<br/>goes here</small></div>}</div>
        <div className="frame-caption"><span>{String(i+1).padStart(2,'0')}</span>{p.caption}</div>
        <div className="perforations">{Array.from({length:9},(_,j)=><i key={j}/>)}</div>
      </button>)}
    </div>
    <div className="film-hint">← swipe or scroll to see every little memory →</div>
  </div>;
}
function App() {
  const [entered,setEntered] = useState(false);
  const [active,setActive] = useState(null);
  const [gift,setGift] = useState(false);
  const [openNotes,setOpenNotes] = useState([]);
  const [sticker,setSticker] = useState('');
  const [secret,setSecret] = useState(false);
  const [music,setMusic] = useState(false);
  const audio = useRef(null);
  const startX = useRef(null);
  const changePhoto = (delta) => setActive(v => { const valid = photos.map((p,i) => p.src ? i : null).filter(i => i !== null); const position = valid.indexOf(v); return valid[(position + delta + valid.length) % valid.length]; });
  useEffect(() => {
    const key = e => { if(e.key === 'Escape') setActive(null); if(active !== null && e.key === 'ArrowRight') changePhoto(1); if(active !== null && e.key === 'ArrowLeft') changePhoto(-1); };
    window.addEventListener('keydown',key); return () => window.removeEventListener('keydown',key);
  },[active]);
  const toggleMusic = async () => {
    if (!c.musicSrc) { setSticker('Add a music file at /public/music/ and set musicSrc in src/config.js.'); return; }
    if (!audio.current) audio.current = new Audio(c.musicSrc);
    if (music) { audio.current.pause(); setMusic(false); } else { try { await audio.current.play(); setMusic(true); } catch { setSticker('Your browser could not play that audio file.'); } }
  };
  const jumpIn = () => { setEntered(true); setTimeout(()=>document.getElementById('note')?.scrollIntoView({behavior:'smooth'}),80); };
  return <main>
    <div className="paper-grain" aria-hidden="true"/>
    <div className="floating-doodles" aria-hidden="true">{['♡','✧','✿','୨୧','⋆','♡','✧','❀'].map((x,i)=><span key={i} style={{'--i':i}}>{x}</span>)}</div>
    <nav className="topbar"><a className="brand" href="#top">a little world <span>♡</span></a><div><a href="#memories">the memories</a><button className="music-toggle" onClick={toggleMusic}>{music?'♫ playing':'♫ music'}</button></div></nav>
    <HeartIntro onOpen={jumpIn}/>
    <div className="page-divider"><span>୨୧</span><i/><span>♡</span><i/><span>୨୧</span></div>
    <section className="note-section section" id="note"><Reveal className="letter-wrap"><div className="washi-tape"/> <span className="tiny-label">A LETTER, JUST FOR YOU · 01</span><h2>Hey, {c.herName}! <em>♡</em></h2><p className="handwritten">{c.note}</p><div className="signature">always, with love <span>♡</span></div><span className="letter-flower">✿</span></Reveal><span className="margin-note">a page from my heart →</span></section>
    <section className="sticker-section section"><Reveal><p className="eyebrow">02 · LITTLE INTERACTIVE TREASURES</p><h2>Pick a little <em>happy</em></h2><p className="muted">Tap around. Each tiny thing has a little surprise.</p></Reveal>
      <div className="treasure-board">
        {[['♡','a heart','You make my heart do this little thing.'],['✿','a flower','A little flower, blooming just for you.'],['✧','a star','Make a wish, birthday girl.'],['✉','a letter','Just a reminder: you are loved.']].map(([symbol,label,msg],i)=><motion.button key={label} className={'treasure treasure-'+i} whileTap={{scale:.9,rotate:8}} onClick={()=>setSticker(sticker===msg?'':msg)}><span>{symbol}</span><small>{label}</small></motion.button>)}
        <motion.button className="treasure treasure-gift" whileTap={{scale:.9}} onClick={()=>setGift(v=>!v)}><span>🎁</span><small>tiny gift</small></motion.button>
      </div>
      <AnimatePresence>{sticker && <motion.div className="sticker-reveal" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}}>{sticker}<button onClick={()=>setSticker('')} aria-label="Close note">×</button></motion.div>}</AnimatePresence>
      <button className="secret-heart" onClick={()=>setSecret(v=>!v)} aria-label="Reveal a hidden message">♡ <small>a little secret</small></button>
      <AnimatePresence>{secret && <motion.p className="secret-note" initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}}>{c.secretMessage}</motion.p>}</AnimatePresence>
    </section>
    <section className="gallery-section section" id="memories"><Reveal><p className="eyebrow">03 · LITTLE MOMENTS, BIG FEELINGS</p><h2>Our little <em>photo album</em></h2><p className="muted">A few frames from a story I never want to forget.</p></Reveal><PhotoAlbum onPhoto={setActive}/></section>
    <section className="love-section section"><Reveal><p className="eyebrow">04 · LITTLE THINGS I ADORE</p><h2>Things I hope you <em>never forget</em></h2><p className="muted">Turn each tiny card over. There's a note on the other side.</p></Reveal><div className="love-cards">{c.loveNotes.map((n,i)=><button className={'love-card love-'+(i%3)+(openNotes.includes(i)?' flipped':'')} key={n.front} onClick={()=>setOpenNotes(old=>old.includes(i)?old.filter(x=>x!==i):[...old,i])}><span className="card-number">0{i+1} / 0{c.loveNotes.length}</span><span className="card-front"><b>{n.front}</b><i>tap to unfold ↗</i></span><span className="card-back">{n.back}<b>♡</b></span></button>)}</div></section>
    <section className="gift-section section"><Reveal><p className="eyebrow">05 · A TINY SURPRISE</p><h2>Something is wrapped <em>for you</em></h2><p className="muted">Go on, birthday girl. Untie the ribbon.</p></Reveal>
      <button className={'big-gift'+(gift?' opened':'')} onClick={()=>setGift(v=>!v)} aria-label="Open the gift"><span className="gift-bow">୨୧</span><span className="gift-lid"/><span className="gift-body"><i/></span><span className="gift-spark">✧　♡　✧</span></button>
      <AnimatePresence>{gift && <motion.div className="gift-letter" initial={{opacity:0,y:28,scale:.94}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:12}}><span>✉ A LITTLE NOTE INSIDE</span><p>{c.giftMessage}</p><button className="primary-button" onClick={()=>setGift(false)}>Okay, I'll wait! 🎀</button></motion.div>}</AnimatePresence>
    </section>
    <section className="countdown-section section"><Reveal><div className="countdown-paper"><span className="eyebrow">06 · THE BIG DAY IS COMING</span><h2>Something special is <em>waiting for you...</em></h2><p className="muted">Every second brings us a little closer to your special surprise.</p><Countdown/><div className="countdown-message"><div className="message-bow">୨୧</div><p>{c.birthdayMessage}</p><strong>{c.signature}</strong></div></div></Reveal></section>
    <footer><button className="made-stamp" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>↑</button><span>MADE WITH A WHOLE LOT OF LOVE</span><strong>{c.herName} ♡</strong><span>AND A LITTLE BIT OF MAGIC</span><button className="hidden-stamp" onClick={()=>setSecret(v=>!v)}>✿</button></footer>
    <AnimatePresence>{active!==null && <motion.div className="lightbox" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setActive(null)} onTouchStart={e=>startX.current=e.touches[0].clientX} onTouchEnd={e=>{if(startX.current===null)return;const dx=e.changedTouches[0].clientX-startX.current;if(Math.abs(dx)>45)changePhoto(dx<0?1:-1);startX.current=null;}} role="dialog" aria-modal="true" aria-label="Photo viewer"><button className="lightbox-close" onClick={()=>setActive(null)}>×</button><button className="lightbox-prev" onClick={e=>{e.stopPropagation();changePhoto(-1)}}>‹</button><figure onClick={e=>e.stopPropagation()}><img src={photos[active].src} alt={photos[active].caption}/><figcaption>{photos[active].caption}</figcaption></figure><button className="lightbox-next" onClick={e=>{e.stopPropagation();changePhoto(1)}}>›</button></motion.div>}</AnimatePresence>
  </main>;
}
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
