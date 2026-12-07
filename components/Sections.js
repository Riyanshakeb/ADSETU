'use client';
import { useState } from 'react';
import Art, { Post } from './Art';

export function Head({ eyebrow, a, b, sub }) {
  return (
    <header className="head">
      <span className="eyebrow">● {eyebrow}</span>
      <h2>{a}<br /><em>{b}</em></h2>
      {sub && <p>{sub}</p>}
    </header>
  );
}

function Tabs({ items, value, onChange }) {
  return <div className="tabs">{items.map(t => <button key={t} aria-pressed={t === value} className={t === value ? 'on' : ''} onClick={() => onChange(t)}>{t}</button>)}</div>;
}

const markets = {
  'India': ['Festive orders', 'Chai Gali', 'Festive hampers are here. Order for your family today.', 'Order today'],
  'United States': ['Sales and app orders', 'Brew Lane', 'Your fall favorite is back. Order ahead and skip the line.', 'Order now'],
  'United Kingdom': ['Store visits', 'Kettle & Co', 'Cosy season is here. Warm up with a friend this weekend.', 'Find a store'],
  'Europe': ['Online sales', 'Maison Brum', 'Slow mornings, small-batch roasts, delivered to your door.', 'Discover'],
};

export function Markets() {
  const [m, setM] = useState('India');
  const [goal, brand, text, cta] = markets[m];
  return (
    <section id="showcase">
      <Head eyebrow="MADE FOR YOUR MARKET" a="Real ad formats, for" b="every market you sell in." sub="Pick a market to see sample ads in social and search formats." />
      <Tabs items={Object.keys(markets)} value={m} onChange={setM} />
      <div className="card market">
        <div>
          <small className="tag">SAMPLE MARKET: {m.toUpperCase()}</small>
          <h3>Goal: {goal}</h3>
          <ul className="ticks"><li>Instagram, Facebook and Google layouts</li><li>Copy written for the local audience</li><li>A clear CTA on every ad</li></ul>
          <a className="btn" href="#start">Try it on your product →</a>
        </div>
        <Post brand="Stride" kind="run" cta="Shop now" text="Every mile starts before sunrise." />
        <Post brand={brand} kind="coffee" cta={cta} text={text} />
        <Post brand="Echo Buds" kind="buds" cta="Learn more" text="Sound that moves with you." />
      </div>
      <p className="note">Concept ads with fictional brands.</p>
    </section>
  );
}

const tools = {
  'Brand Brain': 'Your brand, products and audience in one shared context.',
  'Full Campaign': 'URL to research, strategy, copy and ads.',
  'Studio': 'Edit copy and layouts in one place.',
  'Image Gen': 'Square and portrait ad images.',
  'Video Gen': 'Scene-by-scene scripts for short video.',
  'Motion Ads': 'Animated text and product reveals.',
  'Audio Gen': 'Voiceover for your scripts.',
  'Library': 'Every approved asset, easy to find.',
  'Distribution': 'Send approved ads to each platform.',
  'Chat': 'Ask for changes in plain words.',
  'Bots': 'Assistants for repeat tasks.',
};
const live = ['Brand Brain', 'Full Campaign'];

export function Workspace() {
  const [t, setT] = useState('Brand Brain');
  const names = Object.keys(tools);
  return (
    <section>
      <Head eyebrow="EVERY TOOL" a="One workspace," b="one Brand Brain." sub="Pick a tool to see what it does." />
      <Tabs items={names} value={t} onChange={setT} />
      <div className="card tool">
        <div>
          <small>{String(names.indexOf(t) + 1).padStart(2, '0')} / {names.length}</small>
          <h3>{t}</h3>
          <p>{tools[t]}</p>
          {live.includes(t) ? <a href="#start" className="link">Try it ↗</a> : <span className="soon">Coming soon</span>}
        </div>
        <div className="toolart"><span /><span /><span /><span /></div>
      </div>
    </section>
  );
}

export function Video() {
  const [t, setT] = useState('UGC ad');
  const ugc = t === 'UGC ad';
  return (
    <section className="tint">
      <Head eyebrow="VIDEO ADS" a="Take the approved campaign" b="into a video ad." sub="Plan creator-style and motion ads from the same audience, angle and claims." />
      <Tabs items={['UGC ad', 'Motion ad']} value={t} onChange={setT} />
      <div className="card video">
        <div>
          <small className="tag">SAMPLE: {t.toUpperCase()}</small>
          <h3>{ugc ? 'A creator-style script, like a real customer talking to camera.' : 'Bold motion text and product reveals that work on mute.'}</h3>
          <ul className="ticks"><li>Scene-by-scene script from your strategy</li><li>Caption-first, works when muted</li><li>Clear closing CTA frame</li></ul>
        </div>
        <div className="reel"><Art kind={ugc ? 'learn' : 'buds'} /><b key={t}>{ugc ? '“I use it every day.”' : 'Hear more.'}</b></div>
      </div>
    </section>
  );
}

export function Demo() {
  const [msg, setMsg] = useState('');
  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    try {
      const res = await fetch('/api/demo', { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const json = await res.json();
      setMsg(res.ok ? 'Thanks! We will contact you soon.' : json.error);
      if (res.ok) form.reset();
    } catch { setMsg('Network problem. Please try again.'); }
  }
  return (
    <form id="demo" className="demo" onSubmit={send}>
      <input name="name" placeholder="Your name" aria-label="Your name" required />
      <input name="email" type="email" placeholder="Work email" aria-label="Work email" required />
      <button className="btn light">Book a demo</button>
      <p role="status">{msg}</p>
    </form>
  );
}
