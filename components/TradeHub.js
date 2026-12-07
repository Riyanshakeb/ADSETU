'use client';
import { useState } from 'react';
import { Head } from './Sections';

const portals = [
  ['DGFT', 'Licences', 'Apply for your Importer Exporter Code (IEC), Advance Authorisation and EPCG.', 'https://www.dgft.gov.in/'],
  ['Trade Connect ePlatform', 'Markets', 'Tariffs, market guides, expert help and Certificate of Origin.', 'https://www.trade.gov.in/'],
  ['ICEGATE', 'Customs', 'Customs e-filing, including shipping bills and bills of entry.', 'https://www.icegate.gov.in/'],
  ['CBIC', 'Customs', 'Customs notifications, circulars and tariff rules.', 'https://www.cbic.gov.in/'],
  ['GST Portal', 'Tax', 'GST registration, returns and the Letter of Undertaking for exports.', 'https://www.gst.gov.in/'],
  ['Export Promotion Mission', 'Finance', 'Niryat Protsahan and Niryat Disha support for exporters.', 'https://www.dgft.gov.in/CP/?opt=export-promotion-mission'],
  ['ECGC', 'Finance', 'Government-owned export credit insurance.', 'https://www.ecgc.in/'],
  ['India Exim Bank', 'Finance', 'Export and import financing.', 'https://www.eximbankindia.in/'],
  ['NIRYAT', 'Markets', 'Trade data by country and commodity.', 'https://niryat.gov.in/'],
  ['Indian Trade Portal', 'Markets', 'Tariff and market access information (maintained by FIEO).', 'https://www.indiantradeportal.in/'],
  ['APEDA', 'Sector boards', 'Agricultural and processed food exports.', 'https://apeda.gov.in/'],
  ['MPEDA', 'Sector boards', 'Marine product exports.', 'https://mpeda.gov.in/'],
  ['Spices Board', 'Sector boards', 'Spice exporter registration and support.', 'https://www.indianspices.com/'],
  ['National Single Window', 'Licences', 'Find and apply for business approvals.', 'https://www.nsws.gov.in/'],
];
const steps = ['Get PAN and a current bank account', 'Apply for IEC on DGFT', 'Register for GST and file LUT (if applicable)', 'Join the relevant export council or board (RCMC)', 'Register your bank AD code on ICEGATE', 'File the shipping bill on ICEGATE'];

export default function TradeHub() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const [done, setDone] = useState([]);
  const cats = ['All', ...new Set(portals.map(p => p[1]))];
  const list = portals.filter(p => (cat === 'All' || p[1] === cat) && p.join(' ').toLowerCase().includes(q.toLowerCase()));
  return (
    <section id="trade">
      <Head eyebrow="🇮🇳 IMPORT · EXPORT" a="India's trade portals," b="all in one place." sub="Official government and public-sector links for importers and exporters." />
      <div className="tabs">{cats.map(c => <button key={c} aria-pressed={c === cat} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
      <input className="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search: IEC, shipping bill, spices…" aria-label="Search portals" />
      <div className="portals">
        {list.map(([name, c, desc, url]) => (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="card portal">
            <small className="tag">{c}</small><h3>{name} ↗</h3><p>{desc}</p>
          </a>
        ))}
        {!list.length && <p>No portal matches that search.</p>}
      </div>
      <div className="card checklist">
        <h3>First export checklist · {done.length}/{steps.length}</h3>
        <progress max={steps.length} value={done.length} />
        {steps.map(s => (
          <label key={s}><input type="checkbox" checked={done.includes(s)} onChange={() => setDone(done.includes(s) ? done.filter(x => x !== s) : [...done, s])} />{s}</label>
        ))}
      </div>
      <p className="note">Independent directory, not affiliated with the Government of India. Confirm rules and fees on the official site.</p>
    </section>
  );
}
