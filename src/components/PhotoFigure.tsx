/**
 * A wide photo with its citation underneath. With no `src`, it shows an
 * "Image Coming Soon" space of the same size, so the layout never jumps.
 */
import { isPlaceholder } from './EssayBody';

export function Citation({ text, className = '' }: { text: string; className?: string }) {
  if (!text) return null;
  const empty = isPlaceholder(text);
  return <p className={`text-sm italic ${empty ? 'text-ink-soft/70' : 'text-ink-soft'} ${className}`}>{empty ? text.replace(/^\[|\]$/g, '') : text}</p>;
}

export default function PhotoFigure({ src, alt, citation, width = 1800, height = 1013 }: { src: string; alt: string; citation: string; width?: number; height?: number }) {
  return (
    <figure className="mx-auto max-w-5xl">
      <div className="overflow-hidden rounded-3xl border border-olive/30 bg-sage-light shadow-[0_18px_40px_-22px_rgba(62,44,31,0.5)]">
        {src ? (
          <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover" />
        ) : (
          <div className="grid aspect-[16/9] w-full place-items-center border-2 border-dashed border-olive/35 text-center">
            <p className="font-display text-2xl font-semibold text-plum italic sm:text-3xl">Image Coming Soon</p>
          </div>
        )}
      </div>
      <figcaption>
        <Citation text={citation} className="mt-3 px-2 text-center" />
      </figcaption>
    </figure>
  );
}
