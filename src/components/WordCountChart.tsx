/**
 * Bar chart of essay word counts over the semester.
 * Data comes from src/content/site.ts → reflections.wordCounts.
 */
import { useState } from 'react';
import { motion } from 'framer-motion';

type Row = { essay: string; month: string; words: number };

const fmt = (n: number) => n.toLocaleString('en-US');

export default function WordCountChart({ title, note, data }: { title: string; note: string; data: Row[] }) {
  const [hover, setHover] = useState<number | null>(null);
  if (data.length === 0) return null;

  const first = data[0].words;
  const last = data[data.length - 1].words;
  const multiple = (last / first).toFixed(1);
  const max = Math.max(...data.map((d) => d.words));
  const step = max > 1500 ? 500 : 250;
  const top = Math.ceil(max / step) * step;
  const ticks = Array.from({ length: top / step + 1 }, (_, i) => i * step);
  const change = (i: number) => (i === 0 ? null : Math.round(((data[i].words - data[i - 1].words) / data[i - 1].words) * 100));

  return (
    <figure className="rounded-3xl border border-olive/30 bg-paper p-6 shadow-sm sm:p-10" aria-labelledby="chart-title">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-sm font-semibold tracking-[0.3em] text-olive-dark uppercase">Word count by essay</p>
          <h2 id="chart-title" className="mt-1 font-script text-5xl text-plum sm:text-6xl">
            {title}
          </h2>
        </div>
        {/* Headline number */}
        <div className="sm:text-right">
          <p className="font-display text-5xl leading-none font-bold text-plum">{multiple}×</p>
          <p className="mt-1 text-sm text-ink-soft">
            longer, from {fmt(first)} to {fmt(last)} words
          </p>
        </div>
      </div>

      {/* Plot */}
      <div className="mt-10 flex gap-3">
        {/* y-axis labels */}
        <div className="relative h-72 w-10 shrink-0 text-right text-xs text-ink-soft" aria-hidden="true">
          {ticks.map((t) => (
            <span key={t} className="absolute right-0" style={{ bottom: `${(t / top) * 100}%`, transform: 'translateY(50%)' }}>
              {fmt(t)}
            </span>
          ))}
        </div>

        <div className="relative h-72 flex-1">
          {/* gridlines */}
          {ticks.map((t) => (
            <span
              key={t}
              className={`absolute right-0 left-0 h-px ${t === 0 ? 'bg-ink/40' : 'bg-olive/15'}`}
              style={{ bottom: `${(t / top) * 100}%` }}
              aria-hidden="true"
            />
          ))}

          {/* bars */}
          <div className="absolute inset-0 grid items-end gap-[8%] px-[4%]" style={{ gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))` }}>
            {data.map((d, i) => {
              const pct = change(i);
              return (
                <div
                  key={d.essay}
                  className="relative flex h-full cursor-default flex-col items-center justify-end outline-none"
                  tabIndex={0}
                  aria-label={`${d.essay}, ${d.month}: ${fmt(d.words)} words${pct !== null ? `, ${pct}% more than the previous essay` : ''}`}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                >
                  {/* value label */}
                  <span className="mb-2 font-display text-lg font-bold text-plum sm:text-xl">{fmt(d.words)}</span>
                  <motion.span
                    className={`block w-full max-w-28 origin-bottom rounded-t-[4px] transition-colors ${hover === null || hover === i ? 'bg-plum' : 'bg-plum/35'}`}
                    style={{ height: `${(d.words / top) * 100}%` }}
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.15 * i, ease: 'easeOut' }}
                  />

                  {/* tooltip */}
                  {hover === i && (
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute left-1/2 z-10 w-44 -translate-x-1/2 rounded-xl border border-olive/30 bg-cream px-3 py-2 text-left text-sm shadow-lg"
                      style={{ top: `calc(${100 - (d.words / top) * 100}% + 0.75rem)` }}
                    >
                      <span className="block font-display text-base font-semibold text-plum">{d.essay}</span>
                      <span className="block text-ink-soft">{d.month}</span>
                      <span className="mt-1 block text-ink">
                        <strong>{fmt(d.words)}</strong> words
                      </span>
                      {pct !== null && <span className="block text-ink-soft">+{pct}% vs. previous essay</span>}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* x-axis labels + growth between essays */}
      <div className="mt-3 flex gap-3">
        <div className="w-10 shrink-0" aria-hidden="true" />
        <div className="grid flex-1 gap-[8%] px-[4%]" style={{ gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))` }} aria-hidden="true">
          {data.map((d, i) => {
            const pct = change(i);
            return (
              <div key={d.essay} className="text-center">
                <span className="block font-display text-base leading-tight font-semibold text-ink sm:text-lg">{d.essay}</span>
                <span className="block text-xs tracking-widest text-ink-soft uppercase">{d.month}</span>
                {pct !== null && (
                  <span className="mt-2 inline-block rounded-full bg-mustard-soft/60 px-2.5 py-0.5 text-xs font-semibold text-ink">+{pct}%</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <figcaption className="mt-8 border-t border-olive/20 pt-4 text-sm text-ink-soft italic">{note}</figcaption>

      {/* Data table (accessible alternative to the chart) */}
      <details className="mt-4 text-sm">
        <summary className="cursor-pointer font-display text-base font-semibold text-olive-dark hover:text-plum">View as table</summary>
        <table className="mt-3 w-full text-left">
          <thead>
            <tr className="border-b border-olive/30 text-ink-soft">
              <th className="py-2 font-semibold">Essay</th>
              <th className="py-2 font-semibold">Month</th>
              <th className="py-2 text-right font-semibold">Words</th>
              <th className="py-2 text-right font-semibold">Change</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d, i) => {
              const pct = change(i);
              return (
                <tr key={d.essay} className="border-b border-olive/15">
                  <td className="py-2">{d.essay}</td>
                  <td className="py-2">{d.month}</td>
                  <td className="py-2 text-right tabular-nums">{fmt(d.words)}</td>
                  <td className="py-2 text-right tabular-nums">{pct === null ? '—' : `+${pct}%`}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
