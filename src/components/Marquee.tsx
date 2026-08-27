import { MARQUEE_TERMS, STATS } from "../data";
import { useCountUp, useReducedMotion, useReveal } from "../hooks";

export function Marquee() {
  const items = [...MARQUEE_TERMS, ...MARQUEE_TERMS];
  return (
    <div className="relative border-y border-line bg-abyss/80 overflow-hidden py-3.5" aria-hidden="true">
      <div className="marquee-track flex w-max items-center gap-8 pr-8">
        {items.map((term, i) => (
          <span key={`${term}-${i}`} className="flex items-center gap-8 shrink-0">
            <span className={`font-mono text-xs uppercase tracking-[0.3em] ${i % 3 === 0 ? "text-neon" : i % 3 === 1 ? "text-dim" : "text-lime/80"}`}>
              {term}
            </span>
            <svg viewBox="0 0 10 10" className="w-2 h-2 text-line2" fill="currentColor" aria-hidden="true">
              <path d="M5 0 10 5 5 10 0 5Z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

function StatItem({ value, suffix, label, decimals = 0, run, index }: {
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
  run: boolean;
  index: number;
}) {
  const reduced = useReducedMotion();
  const n = useCountUp(value, run, reduced, 1500 + index * 150, decimals);
  return (
    <div className="relative px-6 py-7 md:py-9 text-center">
      <p className="font-display font-black text-3xl md:text-5xl text-ink tabular-nums">
        {decimals > 0 ? n.toFixed(decimals).replace(".", ",") : Math.round(n).toLocaleString("pt-BR")}
        <span className="text-lime">{suffix}</span>
      </p>
      <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-faint mt-2">{label}</p>
    </div>
  );
}

export function StatsStrip() {
  const { ref, shown } = useReveal<HTMLDivElement>(0.3);
  return (
    <div ref={ref} className="mx-auto max-w-6xl px-5 pt-14">
      <div className={`rv ${shown ? "rv-in" : ""} grid grid-cols-2 md:grid-cols-4 gap-px bg-line border border-line`}>
        {STATS.map((s, i) => (
          <div key={s.label} className="bg-panel/80">
            <StatItem {...s} run={shown} index={i} />
          </div>
        ))}
      </div>
    </div>
  );
}
