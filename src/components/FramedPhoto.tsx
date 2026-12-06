/**
 * Instant-photo style frame with a strip of tape, slightly tilted, with the
 * citation underneath. Used on the Home and Reflections pages.
 * With no `src`, shows a "Photo Coming Soon" space of the same size.
 */
import { Citation } from './PhotoFigure';

type Props = {
  src: string;
  alt: string;
  citation: string;
  caption?: string;
  tilt?: 'left' | 'right';
  priority?: boolean;
  shape?: 'portrait' | 'landscape'; // tall (4:5) or wide (4:3) photo
};

export default function FramedPhoto({ src, alt, citation, caption = '', tilt = 'right', priority = false, shape = 'portrait' }: Props) {
  const aspect = shape === 'portrait' ? 'aspect-[4/5]' : 'aspect-[4/3]';
  return (
    <div className={`relative mx-auto w-full ${shape === 'portrait' ? 'max-w-md' : 'max-w-xl'}`}>
      <figure
        className={`relative rounded-lg border border-olive/30 bg-paper p-3 shadow-[0_18px_40px_-18px_rgba(62,44,31,0.45)] transition-transform duration-500 hover:rotate-0 ${
          tilt === 'right' ? 'rotate-2' : '-rotate-2'
        } ${caption ? 'pb-12' : 'pb-9'}`}
      >
        <span className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 bg-mustard/45" aria-hidden="true" />
        {src ? (
          <img
            src={src}
            alt={alt}
            width={900}
            height={1125}
            className={`${aspect} w-full rounded bg-sage-light object-cover`}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
          />
        ) : (
          <div className={`grid ${aspect} w-full place-items-center rounded border-2 border-dashed border-olive/40 bg-sage-light px-6 text-center`}>
            <p className="font-display text-2xl font-semibold text-plum italic">Photo Coming Soon</p>
          </div>
        )}
        {caption && <figcaption className="absolute right-0 bottom-2 left-0 text-center font-script text-3xl text-plum">{caption}</figcaption>}
      </figure>
      <Citation text={citation} className="mt-5 text-center" />
    </div>
  );
}
