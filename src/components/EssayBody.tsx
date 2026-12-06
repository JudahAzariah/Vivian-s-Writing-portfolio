/**
 * Renders essay text from a .md file.
 *  - Every line of text becomes its own paragraph (blank lines are fine too).
 *  - "# Title"   → centered title
 *  - "## Heading" → section heading
 *  - "> quote"   → indented quotation
 * If the file only contains a bracketed placeholder like
 * "[Insert … Here]", a styled "coming soon" box is shown instead.
 */

export function cleanText(raw: string) {
  return raw.replace(/^﻿/, '').replace(/\r\n?/g, '\n').trim();
}

export function isPlaceholder(raw: string) {
  const t = cleanText(raw);
  return t === '' || /^\[[^\]]*\]$/.test(t);
}

export function wordCount(raw: string) {
  return cleanText(raw).split(/\s+/).filter(Boolean).length;
}

export default function EssayBody({ text, large = false }: { text: string; large?: boolean }) {
  const t = cleanText(text);

  if (isPlaceholder(t)) {
    const label = t.replace(/^\[|\]$/g, '') || 'Coming soon';
    return (
      <div
        className={`grid place-items-center rounded-2xl border-2 border-dashed border-olive/35 bg-cream/60 px-6 text-center ${
          large ? 'min-h-[22rem] py-16' : 'min-h-[16rem] py-12'
        }`}
      >
        <div>
          <p className={`font-display font-semibold text-plum italic ${large ? 'text-3xl' : 'text-2xl'}`}>{label}</p>
          <p className="mt-3 text-sm text-ink-soft">This space is ready for writing.</p>
        </div>
      </div>
    );
  }

  const lines = t.split('\n').map((l) => l.trim()).filter(Boolean);
  return (
    <div className="prose-essay text-[1.075rem] leading-[2.1rem] text-ink sm:text-[1.125rem]">
      {lines.map((line, i) => {
        if (line.startsWith('## ')) return <h2 key={i}>{line.slice(3)}</h2>;
        if (line.startsWith('# ')) return <h1 key={i}>{line.slice(2)}</h1>;
        if (line.startsWith('> '))
          return (
            <blockquote key={i} className="my-5 border-l-4 border-mustard/70 pl-5 text-ink-soft italic">
              {line.slice(2)}
            </blockquote>
          );
        return <p key={i}>{line}</p>;
      })}
    </div>
  );
}
