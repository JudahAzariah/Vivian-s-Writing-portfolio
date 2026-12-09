import { useRef, useSyncExternalStore, type KeyboardEvent } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { essays, finalReflection, studioWritings, type DraftVersion, type Essay } from '../content/site';
import { accentStyles } from '../components/EssayDecor';
import Divider from '../components/Divider';
import NotFound from './NotFound';

/** True on screens wide enough for an embedded PDF viewer (phones can't show PDFs inside a page). */
const wideQuery = '(min-width: 768px)';
function useIsWide() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(wideQuery);
      m.addEventListener('change', cb);
      return () => m.removeEventListener('change', cb);
    },
    () => window.matchMedia(wideQuery).matches,
  );
}

function PdfViewer({ version, essayTitle }: { version: DraftVersion; essayTitle: string }) {
  const wide = useIsWide();
  if (wide) {
    // The PDF only downloads when this draft is being viewed.
    return (
      <iframe
        src={`${version.pdf}#view=FitH`}
        title={`${essayTitle} — ${version.name} (PDF)`}
        className="h-[80vh] min-h-[32rem] w-full rounded-xl border border-olive/20 bg-white"
      />
    );
  }
  return (
    <a href={version.pdf} target="_blank" rel="noopener" className="block overflow-hidden rounded-xl border border-olive/20 bg-white">
      <img src={version.preview} alt={`First page of ${version.fileName}`} width={600} height={466} className="w-full" />
      <span className="block bg-plum py-3 text-center font-display text-lg font-semibold text-cream">Open PDF</span>
    </a>
  );
}

type Collection = {
  items: Essay[];
  basePath: string; // e.g. /revisions
  section: string; // e.g. Revisions
  nextLabel: string; // e.g. Next essay
};

const plural = (n: number) => `${n} ${n === 1 ? 'page' : 'pages'}`;

export default function EssayPage() {
  return <DocumentPage items={essays} basePath="/revisions" section="Revisions" nextLabel="Next essay" />;
}

export function StudioWritingPage() {
  return <DocumentPage items={studioWritings} basePath="/goals" section="Goals" nextLabel="Next Studio Writing" />;
}

export function ReflectionPage() {
  return <DocumentPage items={[finalReflection]} basePath="/reflections" section="Reflections" nextLabel="" />;
}

function DocumentPage({ items, basePath, section, nextLabel }: Collection) {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const index = items.findIndex((e) => e.slug === slug);
  if (index === -1) return <NotFound />;
  const essay = items[index];
  const next = items[(index + 1) % items.length];
  const a = accentStyles[essay.accent];
  const count = essay.versions.length;

  const raw = Number(params.get('v'));
  const active = raw >= 1 && raw <= count ? raw - 1 : 0;
  const version = essay.versions[active];

  const select = (i: number, focus = false) => {
    setParams(i === 0 ? {} : { v: String(i + 1) }, { replace: true, preventScrollReset: true });
    if (focus) tabsRef.current[i]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') select((active + 1) % count, true);
    else if (e.key === 'ArrowLeft') select((active + count - 1) % count, true);
    else if (e.key === 'Home') select(0, true);
    else if (e.key === 'End') select(count - 1, true);
    else return;
    e.preventDefault();
  };

  return (
    <article className="mx-auto max-w-5xl px-5 pt-8 sm:px-8">
      <Link
        to={basePath}
        className="inline-flex items-center gap-2 rounded-full border border-olive/30 bg-paper px-4 py-2 font-display text-base font-semibold text-olive-dark transition hover:border-olive hover:bg-sage-light"
      >
        <span aria-hidden="true">←</span> Back to {section}
      </Link>

      {/* Header */}
      <header className="mt-8 text-center">
        <p className="font-display text-sm font-semibold tracking-[0.3em] text-olive-dark uppercase">{section}{items.length > 1 && ` · No. 0${index + 1}`}</p>
        <h1 className="mt-2 font-script text-6xl leading-tight text-plum sm:text-7xl">{essay.title}</h1>
        {essay.intro && <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{essay.intro}</p>}
        <Divider className="mt-6" />
      </header>

      {/* Tabs (only when there is more than one file) */}
      {count > 1 && (
      <div
        role="tablist"
        aria-label="Draft versions"
        onKeyDown={onKey}
        className="mx-auto mt-10 grid max-w-xl gap-1.5 rounded-2xl border border-olive/25 bg-sage-light/60 p-1.5"
        style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
      >
        {essay.versions.map((v, i) => {
          const selected = i === active;
          return (
            <button
              key={v.pdf}
              ref={(el) => {
                tabsRef.current[i] = el;
              }}
              role="tab"
              id={`tab-${i}`}
              aria-selected={selected}
              aria-controls="draft-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              className={`relative rounded-xl px-2 py-3 text-center transition-colors sm:px-4 ${selected ? 'text-plum' : 'text-ink-soft hover:text-plum'}`}
            >
              {selected && (
                <motion.span
                  layoutId="tab-bg"
                  className="absolute inset-0 rounded-xl border border-olive/30 bg-paper shadow-sm"
                  transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative block font-display text-lg font-semibold sm:text-xl">{v.name}</span>
              <span className="relative block text-xs text-ink-soft">{plural(v.pages)}</span>
              {selected && <span className={`relative mx-auto mt-1 block h-1 w-8 rounded-full ${a.dot}`} aria-hidden="true" />}
            </button>
          );
        })}
      </div>
      )}

      {/* Draft content */}
      <div className="mt-8 rounded-3xl border border-olive/30 bg-paper p-3 shadow-[0_14px_40px_-22px_rgba(62,44,31,0.45)] sm:p-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.section
            key={active}
            id="draft-panel"
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1">
              <div className="min-w-0">
                <h2 className="font-display text-2xl font-semibold text-plum">{version.name}</h2>
                <p className="truncate text-sm text-ink-soft">
                  {version.fileName} · {plural(version.pages)} · {version.sizeKB} KB
                </p>
              </div>
              <div className="flex gap-2">
                <a
                  href={version.pdf}
                  target="_blank"
                  rel="noopener"
                  className="rounded-full border-2 border-olive px-4 py-1.5 font-display text-base font-semibold text-olive-dark transition hover:bg-olive hover:text-cream"
                >
                  Open in new tab
                </a>
                <a
                  href={version.pdf}
                  download={version.fileName}
                  className="rounded-full bg-plum px-4 py-1.5 font-display text-base font-semibold text-cream transition hover:bg-plum-deep"
                >
                  Download
                </a>
              </div>
            </div>
            <PdfViewer version={version} essayTitle={essay.title} />
          </motion.section>
        </AnimatePresence>
      </div>

      {/* Next item */}
      {items.length > 1 && (
      <div className="mt-14 flex flex-col items-center gap-4 rounded-3xl border border-olive/25 bg-sage-light/50 p-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-display text-sm tracking-[0.25em] text-olive-dark uppercase">{nextLabel}</p>
          <p className="font-display text-2xl font-semibold text-plum">{next.title}</p>
        </div>
        <Link
          to={`${basePath}/${next.slug}`}
          className="inline-flex items-center gap-2 rounded-full bg-plum px-6 py-3 font-display text-lg font-semibold text-cream shadow-md transition hover:-translate-y-0.5 hover:bg-plum-deep"
        >
          Continue reading
        </Link>
      </div>
      )}
    </article>
  );
}
