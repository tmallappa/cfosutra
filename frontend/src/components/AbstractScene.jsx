const C = { forest: "#0d2b1f", green: "#1a5c3a", mint: "#7ecba1", amber: "#c47f2a", cream: "#f1eee6" };

const DotGrid = () => (
  <g fill={C.forest} opacity="0.12">
    {Array.from({ length: 8 }).map((_, r) =>
      Array.from({ length: 16 }).map((_, c) => (
        <circle key={`${r}-${c}`} cx={40 + c * 48} cy={40 + r * 48} r="2" />
      ))
    )}
  </g>
);

const LedgerLines = ({ x = 48, y = 48, color = C.forest, opacity = 0.55 }) => (
  <g fill={color} opacity={opacity}>
    <rect x={x} y={y} width="120" height="8" rx="4" />
    <rect x={x} y={y + 20} width="86" height="6" rx="3" />
    <rect x={x} y={y + 38} width="52" height="5" rx="2.5" />
  </g>
);

const VARIANTS = {
  hero: (
    <>
      <DotGrid />
      <path d="M0 300 C 120 280, 220 330, 340 250 S 580 160, 800 100 L800 420 L0 420 Z" fill={C.mint} opacity="0.4" />
      <path d="M0 340 C 140 320, 260 360, 400 300 S 640 230, 800 190 L800 420 L0 420 Z" fill={C.green} opacity="0.45" />
      <path d="M0 375 C 160 360, 300 385, 440 345 S 660 300, 800 275 L800 420 L0 420 Z" fill={C.forest} opacity="0.55" />
      <path d="M70 320 L200 265 L330 285 L460 195 L600 145 L740 70" stroke={C.amber} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {[[70, 320], [200, 265], [330, 285], [460, 195], [600, 145], [740, 70]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="7" fill={C.cream} stroke={C.amber} strokeWidth="4" />
      ))}
      <circle cx="640" cy="290" r="72" fill="none" stroke={C.forest} strokeWidth="2.5" opacity="0.5" />
      <circle cx="640" cy="290" r="46" fill="none" stroke={C.forest} strokeWidth="2" opacity="0.3" />
      <LedgerLines />
    </>
  ),
  "finance-operations": (
    <>
      <DotGrid />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={90 + i * 95} y={330 - i * 32} width="46" height={90 + i * 32} rx="6"
          fill={i % 3 === 2 ? C.amber : i % 2 ? C.green : C.mint} opacity={i % 3 === 2 ? 0.8 : 0.55} />
      ))}
      <line x1="60" y1="332" x2="740" y2="332" stroke={C.forest} strokeWidth="3" opacity="0.6" />
      <LedgerLines />
    </>
  ),
  "cfo-advisory": (
    <>
      <DotGrid />
      <path d="M70 330 C 220 320, 330 250, 460 180 S 660 90, 750 60" stroke={C.green} strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M70 330 C 220 320, 330 250, 460 180 S 660 90, 750 60 L750 330 Z" fill={C.mint} opacity="0.25" />
      <path d="M700 52 L752 58 L736 108" stroke={C.green} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="250" cy="290" r="40" fill="none" stroke={C.amber} strokeWidth="3" opacity="0.7" />
      <LedgerLines />
    </>
  ),
  transactions: (
    <>
      <DotGrid />
      <circle cx="330" cy="200" r="120" fill={C.mint} opacity="0.5" />
      <circle cx="470" cy="200" r="120" fill={C.amber} opacity="0.45" />
      <circle cx="330" cy="200" r="120" fill="none" stroke={C.forest} strokeWidth="3" />
      <circle cx="470" cy="200" r="120" fill="none" stroke={C.forest} strokeWidth="3" />
      <path d="M600 300 L700 300 M672 272 L704 300 L672 328" stroke={C.forest} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <LedgerLines />
    </>
  ),
  talent: (
    <>
      <DotGrid />
      {[[180, 260], [330, 150], [480, 260], [620, 140], [400, 90], [260, 120]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 2 ? 26 : 34} fill={i % 3 === 0 ? C.forest : i % 3 === 1 ? C.mint : C.amber} opacity={i % 3 === 0 ? 0.85 : 0.6} />
      ))}
      {[[[180, 260], [330, 150]], [[330, 150], [480, 260]], [[480, 260], [620, 140]], [[330, 150], [400, 90]], [[180, 260], [260, 120]], [[260, 120], [400, 90]], [[400, 90], [620, 140]]].map(([[x1, y1], [x2, y2]], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.forest} strokeWidth="2" opacity="0.35" />
      ))}
      <LedgerLines />
    </>
  ),
};

export default function AbstractScene({ variant = "hero", className = "" }) {
  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`} style={{ backgroundColor: C.cream }} aria-hidden="true">
      <svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        {VARIANTS[variant] || VARIANTS.hero}
      </svg>
    </div>
  );
}
