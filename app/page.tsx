import Link from "next/link";
import Button from "./components/site/Button";
import Eyebrow from "./components/site/Eyebrow";
import MonoLabel from "./components/site/MonoLabel";
import SectionHeading from "./components/site/SectionHeading";
import PhotoFrame from "./components/site/PhotoFrame";
import SocialLinks from "./components/site/SocialLinks";
import OrderBookCard from "./components/site/OrderBookCard";
import Ticker from "./components/site/Ticker";
import { projects } from "./projects/Projects";
import { heroPhotos } from "@/content/photos";

function VinylRing() {
  const radii = [372, 340, 308, 276, 244, 212, 180, 148, 116];
  return (
    <svg
      className="hidden lg:block absolute top-2 pointer-events-none spin-slow"
      style={{ right: "calc(max(0px, (100% - 1280px) / 2) - 14rem)" }}
      width="500"
      height="500"
      viewBox="0 0 760 760"
      aria-hidden="true"
    >
      {radii.map((r) => (
        <circle
          key={r}
          cx="380"
          cy="380"
          r={r}
          fill="none"
          stroke="var(--jazz-line)"
          strokeWidth="2"
        />
      ))}
      <circle cx="380" cy="380" r="84" fill="var(--jazz-accent)" />
      <circle cx="380" cy="380" r="9" fill="var(--jazz-bg)" />
    </svg>
  );
}

type Chord = {
  name: string;
  tag: string;
  label: string;
  frets: string[];
  muted: number[]; // string numbers (1 = high e, 6 = low E)
  notes: { string: number; col: number; label: string; root?: boolean }[];
  caption: string;
};

const chords: Chord[] = [
  {
    name: "Dm7 · drop-2",
    tag: "ii in C major",
    label: "Dm7 drop-2 voicing on the fretboard, frets 5 to 8",
    frets: ["5", "6", "7", "8"],
    muted: [1, 6],
    notes: [
      { string: 5, col: 0, label: "D", root: true },
      { string: 3, col: 0, label: "C" },
      { string: 2, col: 1, label: "F" },
      { string: 4, col: 2, label: "A" },
    ],
    caption: "The first chord of a ii–V–I in C: Dm7, G7, Cmaj7. Voice leading is the whole game.",
  },
  {
    name: "G7 · drop-2",
    tag: "V in C major",
    label: "G7 drop-2 voicing on the fretboard, frets 3 to 6",
    frets: ["3", "4", "5", "6"],
    muted: [5, 6],
    notes: [
      { string: 1, col: 0, label: "G", root: true },
      { string: 2, col: 0, label: "D" },
      { string: 3, col: 1, label: "B" },
      { string: 4, col: 0, label: "F" },
    ],
    caption: "Then the V: C falls to B, A falls to G, while D and F hold. The 3rd and 7th are the whole sound.",
  },
];

const stringY = (n: number) => 24 + (n - 1) * 34;

function FretboardCard({ chord, index }: { chord: Chord; index: number }) {
  const strumOrder = [...chord.notes].sort((a, b) => b.string - a.string).map((n) => n.label);
  return (
    <div className="relative glass-panel p-6 flex flex-col gap-5">
      <div className="flex justify-between items-baseline">
        <MonoStrong>{chord.name}</MonoStrong>
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-jazz-muted">
          {chord.tag}
        </span>
      </div>
      <svg role="img" aria-label={chord.label} viewBox="0 0 471 236" className="w-full h-auto">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <line
            key={n}
            x1="40"
            y1={stringY(n)}
            x2="440"
            y2={stringY(n)}
            stroke="var(--jazz-edge)"
            strokeWidth={1.2 + (n - 1) * 0.5}
          />
        ))}
        {[40, 140, 240, 340, 440].map((x) => (
          <line key={x} x1={x} y1="24" x2={x} y2="194" stroke="var(--jazz-line)" strokeWidth="2" />
        ))}
        {chord.muted.map((n) => (
          <text key={n} x="20" y={stringY(n) + 5} textAnchor="middle" className="fill-jazz-muted font-mono text-[16px]">×</text>
        ))}
        {chord.notes.map((note) => {
          const cx = 90 + note.col * 100;
          const cy = stringY(note.string);
          return (
            <g key={note.label} className="note-play" style={{ animationDelay: `${index * 3.2 + strumOrder.indexOf(note.label) * 0.09}s` }}>
              <circle
                cx={cx}
                cy={cy}
                r={note.root ? 14 : 13}
                fill={note.root ? "var(--jazz-accent)" : "var(--jazz-bg)"}
                stroke="var(--jazz-accent)"
                strokeWidth="2"
              />
              <text
                x={cx}
                y={cy + 4}
                textAnchor="middle"
                className={`${note.root ? "fill-jazz-ink" : "fill-jazz-accent"} font-mono text-[12px] font-medium`}
              >
                {note.label}
              </text>
            </g>
          );
        })}
        {chord.frets.map((label, i) => (
          <text key={label} x={90 + i * 100} y="226" textAnchor="middle" className="fill-jazz-muted font-mono text-[12px]">
            {label}
          </text>
        ))}
      </svg>
      <p className="font-sans text-sm leading-relaxed text-jazz-muted m-0">{chord.caption}</p>
    </div>
  );
}

function MonoStrong({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-xs uppercase tracking-[0.12em] text-jazz-fg">
      {children}
    </span>
  );
}

const rooms = [
  {
    n: "01",
    title: "Music",
    href: "/music",
    desc: "Jazz, neo-soul and funk: what I'm practising and where I'm headed.",
  },
  {
    n: "02",
    title: "Fitness",
    href: "/fitness",
    desc: "The split, the big three lifts and a running training log.",
  },
  {
    n: "03",
    title: "Projects",
    href: "/projects",
    desc: "Matching engines, pricing models and data tools I've built.",
  },
  {
    n: "04",
    title: "Photos",
    href: "/photos",
    desc: "Moments away from the screen.",
  },
];

const focus = [
  {
    label: "C++20 · concurrency",
    title: "Matching engines",
    slug: "high-performance-cpp-orderbook",
    desc: "Price-time priority matching, multiple order types and thread-safe concurrent operations.",
  },
  {
    label: "C++17 · Monte Carlo",
    title: "Pricing & risk",
    slug: "montecarlo-simulation",
    desc: "Options under GBM, Heston, Merton, CIR and multi-asset models, with variance reduction and VaR/CVaR. ~130M paths/sec on 8 cores.",
  },
  {
    label: "Python · time series",
    title: "Forecasting",
    slug: "timeseries-forecasting-weather",
    desc: "ARIMA and XGBoost on energy load and solar generation, compared on RMSE, MAE and R².",
  },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden page-x py-16 lg:py-0 lg:min-h-[760px] flex items-center">
        <VinylRing />
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 w-full items-center">
          <div className="lg:col-span-7 flex flex-col gap-8">
            <Eyebrow>Hamburg · Quant developer + jazz guitarist</Eyebrow>
            <h1 className="font-serif font-normal text-6xl sm:text-7xl md:text-8xl lg:text-[104px] leading-[0.92] text-jazz-fg m-0">
              Fast code
              <br />
              that <em className="italic text-jazz-accent">swings.</em>
              <span className="caret" aria-hidden="true" />
            </h1>
            <p className="font-sans text-lg md:text-xl leading-relaxed text-jazz-muted m-0 max-w-xl">
              I&apos;m Sonny Sarkar, an M.Sc. Data Science student in Hamburg. I
              write C++ for trading problems: order matching, option pricing
              and risk. And I play jazz guitar.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href="/projects">See the projects</Button>
              <Button href="/music" variant="outline">
                Listen to the music
              </Button>
            </div>
            <SocialLinks />
          </div>
          <div className="lg:col-span-5">
            <PhotoFrame
              src={heroPhotos.home.src}
              alt={heroPhotos.home.alt}
              position={heroPhotos.home.position}
              caption={heroPhotos.home.caption}
              priority
            >
              <div className="hidden lg:block absolute -left-24 min-[1440px]:-left-32 -bottom-6 w-[320px]">
                <OrderBookCard />
              </div>
            </PhotoFrame>
            <div className="lg:hidden mt-6">
              <OrderBookCard />
            </div>
          </div>
        </div>
      </section>

      <Ticker />

      {/* ABOUT */}
      <section className="border-t border-jazz-line page-x py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6">
          <div className="md:col-span-3">
            <Eyebrow>01 — About</Eyebrow>
          </div>
          <div className="md:col-span-9 flex flex-col gap-14">
            <p className="font-serif font-normal text-3xl md:text-4xl lg:text-[32px] leading-[1.18] text-jazz-fg m-0 max-w-3xl">
              I&apos;m a developer who thinks in systems and plays in swing
              time. I build low-latency C++ for trading problems: matching
              engines, option pricing and risk. On the guitar I chase
              voicings, bebop lines and the discipline of listening.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div className="flex flex-col gap-3 pt-6 border-t border-jazz-line">
                <Eyebrow className="text-xs">Studying</Eyebrow>
                <p className="font-sans text-[17px] leading-relaxed text-jazz-fg m-0">
                  M.Sc. Data Science at Technische Universität Hamburg.
                </p>
              </div>
              <div className="flex flex-col gap-3 pt-6 border-t border-jazz-line">
                <Eyebrow className="text-xs">Experience</Eyebrow>
                <p className="font-sans text-[17px] leading-relaxed text-jazz-fg m-0">
                  Samsung R&amp;D (on-device NLP/ML) and Evitado (Android,
                  real-time sensor systems).
                </p>
              </div>
              <div className="flex flex-col gap-3 pt-6 border-t border-jazz-line">
                <Eyebrow className="text-xs">Looking for</Eyebrow>
                <p className="font-sans text-[17px] leading-relaxed text-jazz-fg m-0">
                  Werkstudent roles in Hamburg, 20 h/week, in quant
                  development, trading systems and ML engineering.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
              {chords.map((c, i) => (
                <FretboardCard key={c.name} chord={c} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUANT FOCUS */}
      <section className="border-t border-jazz-line page-x py-20">
        <div className="flex flex-col gap-10">
          <SectionHeading eyebrow="02 — Quant focus" title="Where the speed matters" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {focus.map((f) => (
              <Link
                key={f.title}
                href={`/projects/${f.slug}`}
                className="p-8 glass-panel flex flex-col gap-4 no-underline text-jazz-fg"
              >
                <MonoLabel>{f.label}</MonoLabel>
                <h3 className="font-serif font-normal text-3xl leading-none text-jazz-fg m-0">{f.title}</h3>
                <p className="font-sans text-base leading-relaxed text-jazz-muted m-0">{f.desc}</p>
                <Eyebrow className="mt-auto pt-2">Read the write-up →</Eyebrow>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FOUR ROOMS */}
      <section className="border-t border-jazz-line page-x py-20">
        <div className="flex flex-col gap-10">
          <SectionHeading eyebrow="03 — Explore" title="Four rooms" />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {rooms.map((room) => (
              <Link
                key={room.href}
                href={room.href}
                className="h-[280px] md:h-[360px] p-8 glass-panel flex flex-col no-underline text-jazz-fg hover:opacity-78 transition-opacity"
              >
                <MonoLabel>{room.n}</MonoLabel>
                <h3 className="font-serif font-normal text-4xl md:text-5xl lg:text-[44px] leading-none text-jazz-fg m-0 mt-auto">
                  {room.title}
                </h3>
                <p className="font-sans text-base leading-relaxed text-jazz-muted m-0 mt-3">
                  {room.desc}
                </p>
                <Eyebrow className="mt-6">Enter →</Eyebrow>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="border-t border-jazz-line page-x py-20">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <SectionHeading eyebrow="04 — Selected work" title="Things I've built" />
            <Link
              href="/projects"
              className="font-mono text-[13px] uppercase tracking-[0.12em] text-jazz-fg no-underline py-3 hover:opacity-78 transition-opacity"
            >
              All projects →
            </Link>
          </div>
          <div className="flex flex-col border-b border-jazz-line">
            {projects.map((project, i) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="py-6 md:min-h-28 grid grid-cols-1 md:grid-cols-[80px_minmax(0,4fr)_minmax(0,4fr)_minmax(0,3fr)] gap-2 md:gap-6 items-center border-t border-jazz-line no-underline text-jazz-fg hover:opacity-78 transition-opacity"
              >
                <MonoLabel>{String(i + 1).padStart(2, "0")}</MonoLabel>
                <h3 className="font-serif font-normal text-2xl md:text-[40px] leading-[1.05] text-jazz-fg m-0">
                  {project.title}
                </h3>
                <p className="font-sans text-base leading-relaxed text-jazz-muted m-0">
                  {project.description}
                </p>
                <p className="font-mono text-xs uppercase tracking-[0.12em] leading-relaxed text-jazz-muted m-0">
                  {project.tags.join(" · ")}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="glass-band border-t border-jazz-line page-x py-24">
        <div className="flex flex-col items-center justify-center text-center gap-7 max-w-4xl mx-auto">
          <Eyebrow>05 — Contact</Eyebrow>
          <h2 className="font-serif font-normal text-4xl sm:text-5xl md:text-6xl lg:text-[40px] leading-none text-jazz-fg m-0">
            Let&apos;s play, or build something together.
          </h2>
          <p className="font-sans text-lg leading-relaxed text-jazz-muted m-0 max-w-xl">
            Open to Werkstudent roles in Hamburg, and to jam sessions. I&apos;m
            looking for bandmates too.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mt-2">
            <Button href="mailto:siddhant.sarkar999@gmail.com">Email me</Button>
            <Button href="https://github.com/Expressoouu" variant="outline">
              GitHub
            </Button>
            <Button
              href="https://www.linkedin.com/in/siddhant1556/"
              variant="outline"
            >
              LinkedIn
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
