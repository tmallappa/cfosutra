const ART = {
  "parttime-cfo": { bg: "#e6f0eb", fg: "#1a5c3a", kind: "word", text: "CFO" },
  "esop": { bg: "#0d2b1f", fg: "#7ecba1", kind: "pie" },
  "rvpc": { bg: "#f3e8d8", fg: "#c47f2a", kind: "word", text: "₹" },
  "growth": { bg: "#0d2b1f", fg: "#7ecba1", kind: "bars" },
  "margin": { bg: "#e6f0eb", fg: "#1a5c3a", kind: "word", text: "%" },
  "cashflow": { bg: "#f7f6f2", fg: "#0d2b1f", kind: "waves" },
  "cfo": { bg: "#f3e8d8", fg: "#c47f2a", kind: "word", text: "F" },
  "d2c-metrics": { bg: "#0d2b1f", fg: "#7ecba1", kind: "word", text: "D2C" },
  "horeca": { bg: "#e6f0eb", fg: "#1a5c3a", kind: "word", text: "H" },
};

const LedgerLines = ({ color, opacity = 0.5 }) => (
  <svg className="absolute bottom-4 right-5" width="44" height="26" viewBox="0 0 44 26" fill="none">
    <rect width="44" height="4" rx="2" fill={color} opacity={opacity} />
    <rect y="11" width="33" height="3.5" rx="1.75" fill={color} opacity={opacity} />
    <rect y="21" width="20" height="3" rx="1.5" fill={color} opacity={opacity} />
  </svg>
);

const Word = ({ text, fg }) => (
  <span className="font-serif italic leading-none select-none" style={{ color: fg, fontSize: "clamp(4.5rem, 9vw, 7.5rem)" }}>
    {text}
  </span>
);

const Pie = ({ fg }) => (
  <svg width="150" height="150" viewBox="0 0 100 100" className="opacity-90">
    <circle cx="50" cy="50" r="40" fill="none" stroke={fg} strokeWidth="2" opacity="0.35" />
    <path d="M50 50 L50 10 A40 40 0 0 1 84.6 65 Z" fill={fg} />
    <path d="M50 50 L84.6 65 A40 40 0 0 1 30 85.7 Z" fill={fg} opacity="0.45" />
    <circle cx="50" cy="50" r="14" fill="none" stroke={fg} strokeWidth="2" />
  </svg>
);

const Bars = ({ fg }) => (
  <svg width="170" height="120" viewBox="0 0 170 120" className="opacity-90">
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={i * 34} y={110 - (i + 1) * 20} width="18" height={(i + 1) * 20} rx="3" fill={fg} opacity={0.35 + i * 0.16} />
    ))}
  </svg>
);

const Waves = ({ fg }) => (
  <svg width="200" height="110" viewBox="0 0 200 110" fill="none">
    {[0, 1, 2].map((i) => (
      <path
        key={i}
        d={`M0 ${30 + i * 26} C 40 ${8 + i * 26}, 70 ${52 + i * 26}, 110 ${30 + i * 26} S 180 ${8 + i * 26}, 200 ${30 + i * 26}`}
        stroke={fg}
        strokeWidth="2.5"
        opacity={0.85 - i * 0.3}
        strokeLinecap="round"
      />
    ))}
  </svg>
);

export default function ArticleArt({ slug, className = "" }) {
  const a = ART[slug] || { bg: "#e6f0eb", fg: "#1a5c3a", kind: "word", text: "C" };
  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden ${className}`}
      style={{ backgroundColor: a.bg }}
      aria-hidden="true"
    >
      {a.kind === "word" && <Word text={a.text} fg={a.fg} />}
      {a.kind === "pie" && <Pie fg={a.fg} />}
      {a.kind === "bars" && <Bars fg={a.fg} />}
      {a.kind === "waves" && <Waves fg={a.fg} />}
      <LedgerLines color={a.fg} />
    </div>
  );
}
