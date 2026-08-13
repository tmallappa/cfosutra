const ART = {
  "parttime-cfo": 0,
  "esop": 1,
  "rvpc": 2,
  "growth": 0,
  "margin": 1,
  "cashflow": 2,
  "cfo": 0,
  "d2c-metrics": 1,
  "horeca": 2,
};

const TONES = [
  { bg: "#f4f3ee", fg: "#0d2b1f" },
  { bg: "#eaf2ed", fg: "#1a5c3a" },
  { bg: "#f6efe4", fg: "#c47f2a" },
];

const ORDER = ["parttime-cfo", "esop", "rvpc", "growth", "margin", "cashflow", "cfo", "d2c-metrics", "horeca"];

export default function ArticleArt({ slug, className = "" }) {
  const tone = TONES[ART[slug] ?? 0];
  const num = String((ORDER.indexOf(slug) + 1) || 1).padStart(2, "0");
  return (
    <div
      className={`relative w-full h-full flex flex-col justify-between p-6 overflow-hidden ${className}`}
      style={{ backgroundColor: tone.bg }}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs tracking-[0.3em]" style={{ color: tone.fg, opacity: 0.55 }}>{num}</span>
        <svg width="30" height="18" viewBox="0 0 30 18" fill="none" style={{ opacity: 0.35 }}>
          <rect width="30" height="2.5" rx="1.25" fill={tone.fg} />
          <rect y="7.5" width="22" height="2" rx="1" fill={tone.fg} />
          <rect y="14" width="13" height="2" rx="1" fill={tone.fg} />
        </svg>
      </div>
      <div className="h-px w-full" style={{ backgroundColor: tone.fg, opacity: 0.12 }} />
    </div>
  );
}
