import type { ReactNode } from 'react';

export default function PageHeader({ eyebrow, title, subtitle, children }: { eyebrow?: string; title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <section className="px-5 pt-14 pb-10 text-center sm:px-8 sm:pt-20">
      {eyebrow && <p className="mb-3 font-display text-sm font-semibold tracking-[0.3em] text-olive-dark uppercase">{eyebrow}</p>}
      <h1 className="font-script text-6xl leading-tight text-plum sm:text-7xl">{title}</h1>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl font-display text-xl text-ink-soft italic sm:text-2xl">
          <span className="mustard-underline">{subtitle}</span>
        </p>
      )}
      {children}
    </section>
  );
}
