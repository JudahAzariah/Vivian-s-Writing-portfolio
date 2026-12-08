import { goals, studioWritings } from '../content/site';
import PageHeader from '../components/PageHeader';
import DocumentSection from '../components/DocumentSection';

/* One vertical section per Studio Writing file, in the same format as the
   Revisions page. Edit text in src/content/site.ts → goals / studioWritings. */
export default function Goals() {
  return (
    <>
      <PageHeader eyebrow={`${studioWritings.length} Studio Writings · Fall 2026`} title={goals.title} subtitle={goals.subtitle} />

      <div className="mx-auto max-w-5xl space-y-12 px-5 sm:px-8">
        {studioWritings.map((item, i) => (
          <DocumentSection key={item.slug} item={item} index={i} basePath="/goals" filesLabel="Studio Writing" openLabel="Open file" />
        ))}
      </div>
    </>
  );
}
