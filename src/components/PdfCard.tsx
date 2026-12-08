/**
 * A chat-style PDF attachment card: a preview of the first page on top,
 * file name + page count + size underneath. Only the tiny .webp preview is
 * loaded with the page; the PDF itself loads only when someone opens it.
 */
import { Link } from 'react-router-dom';
import type { DraftVersion } from '../content/site';

export default function PdfCard({ version, to, chipClass = '' }: { version: DraftVersion; to: string; chipClass?: string }) {
  return (
    <Link
      to={to}
      aria-label={`Read ${version.fileName}, ${version.pages} ${version.pages === 1 ? 'page' : 'pages'}`}
      className="group block overflow-hidden rounded-2xl border border-olive/25 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:-translate-y-1"
    >
      {/* First-page preview */}
      <div className="relative aspect-[600/466] overflow-hidden border-b border-olive/15 bg-white">
        <img
          src={version.preview}
          alt=""
          width={600}
          height={466}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
        />
        {/* soft fade at the bottom, like the page continues */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent" aria-hidden="true" />
        <span className={`absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${chipClass}`}>{version.name}</span>
      </div>

      {/* File info bar */}
      <div className="flex items-center gap-3 bg-paper px-4 py-3">
        <span className="grid h-10 w-9 shrink-0 place-items-center rounded-md bg-[#c8372d] text-[0.65rem] font-bold tracking-wide text-white" aria-hidden="true">
          PDF
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-medium text-ink">{version.fileName}</span>
          <span className="block text-xs text-ink-soft">
            {version.pages} {version.pages === 1 ? 'page' : 'pages'} · PDF · {version.sizeKB} KB
          </span>
        </span>
      </div>
    </Link>
  );
}
