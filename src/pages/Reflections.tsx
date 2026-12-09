import { finalReflection, reflections } from '../content/site';
import PageHero from '../components/PageHero';
import WordCountChart from '../components/WordCountChart';
import DocumentSection from '../components/DocumentSection';

/* The chart data lives in src/content/site.ts → reflections.wordCounts.
   The Final Reflection PDF is set in src/content/site.ts → finalReflection. */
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

      <div className="mx-auto mt-12 max-w-5xl px-5 sm:px-8">
        <DocumentSection item={finalReflection} basePath="/reflections" filesLabel="Reflection essay" openLabel="Open reflection" />
      </div>
    </>
  );
}
