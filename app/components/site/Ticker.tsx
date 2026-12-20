const items = [
  "C++20", "price-time priority matching", "~130M paths/sec on 8 cores", "GBM · Heston · Merton · CIR",
  "VaR / CVaR", "thread-safe concurrency", "ARIMA · XGBoost", "variance reduction",
];

// Each half repeats the items so it is wider than any screen (4 x ~1.9k px > 5120px);
// the track scrolls by exactly one half, so the loop has no gap or jump.
const REPEATS = 4;

export default function Ticker() {
  const half = Array.from({ length: REPEATS }, (_, r) =>
    items.map((t) => (
      <span key={`${r}-${t}`} className="flex items-center gap-8 whitespace-nowrap">
        <span>{t}</span>
        <span className="text-jazz-accent" aria-hidden="true">/</span>
      </span>
    ))
  );
  return (
    <div className="border-t border-jazz-line overflow-hidden py-4 font-mono text-xs uppercase tracking-[0.12em] text-jazz-muted" aria-label={items.join(", ")}>
      <div className="ticker-track flex w-max" aria-hidden="true">
        <div className="flex gap-8 pr-8">{half}</div>
        <div className="flex gap-8 pr-8">{half}</div>
      </div>
    </div>
  );
}
