/**
 * One vertical section on the Revisions or Goals page: number, title, short
 * description, and the PDF files as chat-style preview cards.
 */
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Essay } from '../content/site';
import PdfCard from './PdfCard';
import { accentStyles } from './EssayDecor';

type Props = {
  item: Essay;
  index?: number; // shows "No. 01" etc. when given
  basePath: string; // e.g. /revisions
  filesLabel: string; // e.g. Drafts
  openLabel: string; // e.g. Open essay
};

export default function DocumentSection({ item, index, basePath, filesLabel, openLabel }: Props) {
  const a = accentStyles[item.accent];
  return (
    <motion.section
      id={item.slug}
      aria-labelledby={`doc-${item.slug}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55 }}
      className="relative scroll-mt-24 overflow-hidden rounded-3xl border border-olive/30 bg-paper shadow-sm"
    >
      <span className={`absolute top-0 right-0 left-0 h-1.5 ${a.band}`} aria-hidden="true" />

      <div className="p-6 pt-9 sm:p-10 sm:pt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            {index !== undefined && <p className="font-display text-sm font-semibold tracking-[0.3em] text-olive-dark uppercase">No. 0{index + 1}</p>}
            <h2 id={`doc-${item.slug}`} className="mt-1 font-display text-4xl leading-tight font-bold text-plum">
              {item.title}
            </h2>
            {item.description && <p className="mt-2 max-w-2xl text-ink-soft">{item.description}</p>}
          </div>
          <Link
            to={`${basePath}/${item.slug}`}
            className="shrink-0 self-start rounded-full border-2 border-plum px-5 py-2 font-display text-base font-semibold text-plum transition hover:bg-plum hover:text-cream sm:self-auto"
          >
            {openLabel}
          </Link>
        </div>

        <h3 className="mt-8 font-display text-sm font-semibold tracking-[0.25em] text-olive-dark uppercase">{filesLabel}</h3>
        <ol className="mt-3 grid gap-5 sm:grid-cols-2">
          {item.versions.map((v, vi) => (
            <li key={v.pdf}>
              <PdfCard version={v} to={`${basePath}/${item.slug}${vi > 0 ? `?v=${vi + 1}` : ''}`} chipClass={a.chip} />
            </li>
          ))}
        </ol>
      </div>
    </motion.section>
  );
}
