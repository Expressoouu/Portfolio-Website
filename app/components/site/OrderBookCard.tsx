import MonoLabel from "./MonoLabel";

// Illustrative depth ladder (not market data). Bars breathe via CSS, see .depth-* in globals.css.
const asks = [
  { p: "100.04", q: 420, w: 38 },
  { p: "100.03", q: 910, w: 74 },
  { p: "100.02", q: 1280, w: 100 },
  { p: "100.01", q: 640, w: 52 },
];
const bids = [
  { p: "100.00", q: 760, w: 62 },
  { p: "99.99", q: 1150, w: 92 },
  { p: "99.98", q: 530, w: 44 },
  { p: "99.97", q: 980, w: 80 },
];

function Row({ p, q, w, side, i }: { p: string; q: number; w: number; side: "ask" | "bid"; i: number }) {
  return (
    <div className="relative flex justify-between font-mono text-xs tabular-nums py-1 px-2 overflow-hidden rounded-sm">
      <span
        className={`depth-bar absolute inset-y-0 right-0 ${side === "bid" ? "bg-jazz-accent/25" : "bg-jazz-raised"}`}
        style={{ width: `${w}%`, animationDelay: `${i * -0.7}s` }}
      />
      <span className={`relative ${side === "bid" ? "text-jazz-accent" : "text-jazz-fg"}`}>{p}</span>
      <span className="relative text-jazz-muted">{q}</span>
    </div>
  );
}

export default function OrderBookCard() {
  return (
    <div className="relative glass-panel p-6 flex flex-col gap-4">
      <div className="flex justify-between items-baseline">
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-jazz-fg">Order book</span>
        <MonoLabel>price-time priority</MonoLabel>
      </div>
      <div className="flex flex-col gap-px" role="img" aria-label="Illustrative order book depth: four ask levels above four bid levels">
        {asks.map((r, i) => <Row key={r.p} {...r} side="ask" i={i} />)}
        <div className="my-1 flex justify-between border-y border-jazz-line py-1 px-2 font-mono text-xs text-jazz-muted">
          <span>spread 0.01</span>
          <span>mid 100.005</span>
        </div>
        {bids.map((r, i) => <Row key={r.p} {...r} side="bid" i={i + 4} />)}
      </div>
      <p className="font-sans text-sm leading-relaxed text-jazz-muted m-0">
        Illustrative depth. The real engine is the C++20 matcher under Projects.
      </p>
    </div>
  );
}
