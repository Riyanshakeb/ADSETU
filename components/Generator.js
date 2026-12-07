'use client';
import { useState } from 'react';

const MARKETS = [['IN', 'India'], ['US', 'United States'], ['UK', 'United Kingdom'], ['EU', 'Europe']];

function save(name, href) {
  const a = document.createElement('a');
  a.href = href; a.download = name; a.click();
}

function downloadPng(v, brand) {
  const c = document.createElement('canvas');
  c.width = c.height = 1080;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 1080, 1080);
  g.addColorStop(0, '#7c4dff'); g.addColorStop(1, '#241a4a');
  x.fillStyle = g; x.fillRect(0, 0, 1080, 1080);
  x.fillStyle = '#ff7a3d'; x.beginPath(); x.arc(960, 130, 220, 0, 7); x.fill();
  const wrap = (text, y, size, weight, max) => {
    x.font = `${weight} ${size}px system-ui, sans-serif`; x.fillStyle = '#fff';
    let line = '', n = 0;
    for (const w of String(text).split(' ')) {
      if (line && x.measureText(line + w).width > 900) {
        x.fillText(line, 90, y, 900); y += size * 1.2; line = '';
        if (++n === max) return y;
      }
      line += w + ' ';
    }
    x.fillText(line, 90, y, 900);
    return y + size * 1.2;
  };
  wrap(brand, 140, 44, 700, 1);
  const y = wrap(v.headline, 380, 96, 800, 3);
  wrap(v.primary, y + 30, 40, 400, 4);
  x.fillStyle = '#fff'; x.beginPath(); x.roundRect(90, 900, 420, 100, 50); x.fill();
  x.fillStyle = '#241a4a'; x.font = '700 40px system-ui'; x.textAlign = 'center'; x.fillText(v.cta, 300, 964, 380);
  save('ad-' + v.name + '.png', c.toDataURL('image/png'));
}

export default function Generator() {
  const [url, setUrl] = useState('');
  const [market, setMarket] = useState('IN');
  const [state, setState] = useState({});
  const [approved, setApproved] = useState(false);
  const { data, error, loading } = state;

  async function run(e) {
    e.preventDefault();
    setState({ loading: true }); setApproved(false);
    try {
      const res = await fetch('/api/campaign', { method: 'POST', body: JSON.stringify({ url, market }) });
      const json = await res.json();
      setState(res.ok ? { data: json } : { error: json.error });
    } catch {
      setState({ error: 'Network problem. Please try again.' });
    }
  }

  const exportJson = () => {
    const href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    save('campaign.json', href);
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  };

  return (
    <div className="window" id="start">
      <div className="bar"><i /><i /><i /><span>app.adsetu / new campaign</span></div>
      <form onSubmit={run}>
        <input id="url" value={url} onChange={e => setUrl(e.target.value)} placeholder="Paste your product URL" aria-label="Product URL" required />
        <select value={market} onChange={e => setMarket(e.target.value)} aria-label="Market">
          {MARKETS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
        <button className="btn" disabled={loading}>{loading ? 'Reading…' : 'Generate →'}</button>
      </form>
      {error && <p className="err" role="alert">{error}</p>}
      {!data && !error && <div className="empty">{loading ? <span className="spin" /> : 'Research → Strategy → Approve → Ads'}</div>}
      {data && (
        <div className="result">
          <small className="tag">{data.mode === 'ai' ? 'AI generated' : 'Template draft'} · {data.page.brand}</small>
          <h4>Research</h4>
          <p>{data.research.summary}</p>
          <p><b>Audience:</b> {data.research.audience}</p>
          <h4>Strategy</h4>
          <p>{data.strategy.angle}</p>
          <div className="chips">{[...data.strategy.channels, ...data.strategy.formats].map(c => <span key={c}>{c}</span>)}</div>
          {!approved
            ? <button className="btn" onClick={() => setApproved(true)}>✓ Approve plan</button>
            : <>
                <h4>Copy and ads (click any text to edit)</h4>
                <div className="variants">
                  {data.variants.map((v, i) => (
                    <div key={i} className="variant">
                      <small className="tag">{v.name}</small>
                      {['headline', 'primary', 'cta'].map(k => (
                        <textarea key={k} aria-label={k} rows={k === 'primary' ? 4 : 2} value={v[k]}
                          onChange={e => setState({ data: { ...data, variants: data.variants.map((o, j) => j === i ? { ...o, [k]: e.target.value } : o) } })} />
                      ))}
                      <button className="btn ghost" onClick={() => downloadPng(v, data.page.brand)}>Download PNG</button>
                    </div>
                  ))}
                </div>
                <h4>15s video script</h4>
                {data.script.map(([t, s]) => <p key={t}><b>{t}</b> {s}</p>)}
                <button className="btn ghost" onClick={exportJson}>Export campaign (JSON)</button>
              </>}
        </div>
      )}
    </div>
  );
}
