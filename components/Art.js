// Original vector artwork, so there are no stock photos or licences to manage.
const scenes = {
  run: ['#fcd9b8', '#6d3df0', <g key="g"><circle cx="150" cy="55" r="40" fill="#fff3" /><path d="M0 170h200v70H0z" fill="#2c2250" /><circle cx="104" cy="66" r="15" fill="#8a4b32" /><path d="M96 84l-18 44 26 16-6 44M100 88l30 24 24-8M84 126l-26 26-28 2M96 92l-30 6-10 22" stroke="#1d1836" strokeWidth="13" fill="none" strokeLinecap="round" /></g>],
  coffee: ['#7a3e24', '#f2b36b', <g key="g"><circle cx="40" cy="40" r="22" fill="#fff4" /><circle cx="165" cy="70" r="14" fill="#fff3" /><path d="M55 105h80v55a40 40 0 01-80 0z" fill="#fff7ec" /><path d="M135 118h12a18 18 0 010 36h-14" stroke="#fff7ec" strokeWidth="10" fill="none" /><path d="M75 90c-12-16 12-20 0-38M100 90c-12-16 12-20 0-38M118 90c-12-16 12-20 0-38" stroke="#fffb" strokeWidth="5" fill="none" strokeLinecap="round" /><circle cx="95" cy="145" r="15" fill="#6d3df0" /></g>],
  buds: ['#eef0f4', '#cfd6e2', <g key="g"><ellipse cx="100" cy="196" rx="70" ry="10" fill="#0002" /><rect x="45" y="115" width="110" height="75" rx="34" fill="#fff" /><path d="M45 145h110" stroke="#d5d9e2" strokeWidth="3" /><g fill="#fff"><circle cx="75" cy="62" r="23" /><rect x="68" y="66" width="14" height="46" rx="7" /><circle cx="128" cy="52" r="23" /><rect x="121" y="56" width="14" height="46" rx="7" /></g><circle cx="75" cy="60" r="8" fill="#333a" /><circle cx="128" cy="50" r="8" fill="#333a" /></g>],
  learn: ['#9ad7f5', '#6d3df0', <g key="g"><circle cx="165" cy="45" r="28" fill="#ffd24d" /><rect x="20" y="40" width="42" height="42" rx="10" fill="#ff7a59" transform="rotate(-14 41 61)" /><circle cx="100" cy="108" r="32" fill="#f3b38f" /><path d="M66 108c-4-52 70-58 70-2-18-4-30-14-36-26-8 14-18 24-34 28z" fill="#3a2340" /><path d="M48 200c4-70 100-70 104 0z" fill="#ff7a59" /><rect x="52" y="168" width="96" height="52" rx="6" fill="#ece9f8" /><circle cx="100" cy="194" r="7" fill="#6d3df0" /></g>],
};

export default function Art({ kind = 'run', className = '' }) {
  const [a, b, body] = scenes[kind];
  return (
    <svg viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice" className={'art ' + className} aria-hidden="true">
      <defs><linearGradient id={'g-' + kind} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <rect width="200" height="220" fill={`url(#g-${kind})`} />
      {body}
    </svg>
  );
}

export function Post({ brand, text, kind, cta, className = '' }) {
  return (
    <div className={'post ' + className}>
      <div className="posthead"><i>{brand[0]}</i><div><b>{brand}</b><small>Sponsored</small></div></div>
      <Art kind={kind} />
      <div className="postcta"><b>{cta}</b><span>›</span></div>
      <p>{text}</p>
    </div>
  );
}
