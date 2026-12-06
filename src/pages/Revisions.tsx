import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { essays, revisions } from '../content/site';
import PageHeader from '../components/PageHeader';
import PdfCard from '../components/PdfCard';
import PhotoFigure from '../components/PhotoFigure';
import { accentStyles } from '../components/EssayDecor';
import { isPlaceholder } from '../components/EssayBody';

/* One vertical section per essay: title → its drafts (as PDF cards) → a few
   sentences about it. Edit text in src/content/site.ts. */
export default function Revisions() {
  return (
    <>
      <PageHeader eyebrow={`${essays.length} essays · draft to final`} title={revisions.title} subtitle={revisions.subtitle} />

      <section aria-label="Photo" className="mb-14 px-5 sm:px-8">
        <PhotoFigure src={revisions.image} alt={revisions.imageAlt} citation={revisions.imageCitation} />
      </section>

      <div className="mx-auto max-w-5xl space-y-12 px-5 sm:px-8">
        {essays.map((essay, i) => {
          const a = accentStyles[essay.accent];
          const aboutIsPlaceholder = essay.about.every((p) => isPlaceholder(p));
          return (
            <motion.section
              key={essay.slug}
              id={essay.slug}
              aria-labelledby={`essay-${essay.slug}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55 }}
              className="relative scroll-mt-24 overflow-hidden rounded-3xl border border-olive/30 bg-paper shadow-sm"
            >
              <span className={`absolute top-0 right-0 left-0 h-1.5 ${a.band}`} aria-hidden="true" />

              <div className="p-6 pt-9 sm:p-10 sm:pt-12">
                {/* Essay heading */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="font-display text-sm font-semibold tracking-[0.3em] text-olive-dark uppercase">No. 0{i + 1}</p>
                    <h2 id={`essay-${essay.slug}`} className="mt-1 font-display text-4xl leading-tight font-bold text-plum">
                      {essay.title}
                    </h2>
                    {essay.description && <p className="mt-2 max-w-2xl text-ink-soft">{essay.description}</p>}
                  </div>
                  <Link
                    to={`/revisions/${essay.slug}`}
                    className="shrink-0 self-start rounded-full border-2 border-plum px-5 py-2 font-display text-base font-semibold text-plum transition hover:bg-plum hover:text-cream sm:self-auto"
                  >
                    Open essay
                  </Link>
                </div>

                {/* Drafts as PDF attachments */}
                <h3 className="mt-8 font-display text-sm font-semibold tracking-[0.25em] text-olive-dark uppercase">Drafts</h3>
                <ol className="mt-3 grid gap-5 sm:grid-cols-2">
                  {essay.versions.map((v, vi) => (
                    <li key={v.pdf}>
                      <PdfCard version={v} to={`/revisions/${essay.slug}?v=${vi + 1}`} chipClass={a.chip} />
                    </li>
                  ))}
                </ol>

                {/* About this essay — space for a few sentences */}
                <div className="mt-8 border-t border-olive/20 pt-6">
                  <h3 className="font-display text-sm font-semibold tracking-[0.25em] text-olive-dark uppercase">About this essay</h3>
                  {aboutIsPlaceholder ? (
                    <div className="mt-3 rounded-2xl border-2 border-dashed border-olive/30 bg-cream/50 px-5 py-8 text-center text-ink-soft italic">
                      {essay.about.join(' ').replace(/^\[|\]$/g, '')}
                    </div>
                  ) : (
                    <div className="mt-3 space-y-3 text-lg leading-relaxed text-ink">
                      {essay.about.map((p, pi) => (
                        <p key={pi}>{p}</p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.section>
          );
        })}
      </div>
    </>
  );
}
