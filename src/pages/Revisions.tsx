import { essays, revisions } from '../content/site';
import PageHeader from '../components/PageHeader';
import PhotoFigure from '../components/PhotoFigure';
import DocumentSection from '../components/DocumentSection';

/* One vertical section per essay: title → its drafts (as PDF cards).
   Edit text in src/content/site.ts. */
export default function Revisions() {
  return (
    <>
      <PageHeader eyebrow={`${essays.length} essays · draft to final`} title={revisions.title} subtitle={revisions.subtitle} />

      <section aria-label="Photo" className="mb-14 px-5 sm:px-8">
        <PhotoFigure src={revisions.image} alt={revisions.imageAlt} citation={revisions.imageCitation} />
      </section>

      <div className="mx-auto max-w-5xl space-y-12 px-5 sm:px-8">
        {essays.map((essay, i) => (
          <DocumentSection key={essay.slug} item={essay} index={i} basePath="/revisions" filesLabel="Drafts" openLabel="Open essay" />
        ))}
      </div>
    </>
  );
}
