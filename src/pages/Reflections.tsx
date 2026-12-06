import { reflections } from '../content/site';
import PageHero from '../components/PageHero';
import EssayBody from '../components/EssayBody';
import WordCountChart from '../components/WordCountChart';

/* Your reflection text lives in src/content/reflection.md — just paste it there.
   The chart data lives in src/content/site.ts → reflections.wordCounts. */
export default function Reflections() {
  return (
    <>
      <PageHero
        eyebrow="Fall 2026 · Final thoughts"
        title={reflections.title}
        image={reflections.image}
        imageAlt={reflections.imageAlt}
        citation={reflections.imageCitation}
      />

      <section id="growth" aria-label="Word count growth" className="mx-auto max-w-4xl scroll-mt-24 px-5 sm:px-8">
        <WordCountChart title={reflections.chartTitle} note={reflections.chartNote} data={reflections.wordCounts} />
      </section>

      <section id="reflection" aria-label="Reflection essay" className="mx-auto mt-12 max-w-4xl scroll-mt-24 px-5 sm:px-8">
        <div className="paper relative min-h-[32rem] overflow-hidden rounded-3xl border border-olive/30 px-6 py-14 shadow-[0_14px_40px_-22px_rgba(62,44,31,0.45)] sm:px-16 sm:py-20">
          <span className="absolute top-0 bottom-0 left-8 w-px bg-plum/15 sm:left-12" aria-hidden="true" />
          <EssayBody text={reflections.content} large />
        </div>
      </section>
    </>
  );
}
