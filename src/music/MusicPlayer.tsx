/**
 * The small floating player (bottom-right). Rendered once in the Layout.
 * The YouTube iframe lives inside `mountRef` and is NEVER moved or
 * re-rendered — the panel only changes its size, so playback never restarts.
 */
import { ChevronDown, ChevronUp, Loader2, Pause, Play, Volume1, Volume2, VolumeX } from 'lucide-react';
import { useMusic } from './MusicContext';

export function Equalizer({ active, className = '' }: { active: boolean; className?: string }) {
  return (
    <span className={`inline-flex h-3.5 items-end gap-[2px] ${className}`} aria-hidden="true">
      {[0.9, 0.5, 0.75].map((h, i) => (
        <span
          key={i}
          className="w-[3px] origin-bottom rounded-full bg-mustard"
          style={{
            height: `${h * 100}%`,
            animation: active ? `eq 0.${8 + i}s ease-in-out ${i * 0.15}s infinite alternate` : 'none',
            transform: active ? undefined : 'scaleY(0.35)',
          }}
        />
      ))}
      <style>{`@keyframes eq { from { transform: scaleY(0.3) } to { transform: scaleY(1) } }`}</style>
    </span>
  );
}

export default function MusicPlayer() {
  const m = useMusic();
  const busy = m.status === 'loading' || m.status === 'buffering';
  const disabled = !m.configured || m.status === 'loading' || m.status === 'error';

  const subtitle = !m.configured
    ? 'Add a YouTube link in site.ts'
    : m.status === 'error'
      ? 'Song unavailable — check the link'
      : m.status === 'loading'
        ? 'Loading…'
        : m.canResume && !m.isPlaying
          ? 'Press play to resume'
          : m.artist;

  const VolumeIcon = m.muted || m.volume === 0 ? VolumeX : m.volume < 50 ? Volume1 : Volume2;

  return (
    <aside
      aria-label="Background music player"
      className="fixed right-3 bottom-3 z-50 w-[min(19rem,calc(100vw-1.5rem))] sm:right-5 sm:bottom-5"
    >
      <div className="relative overflow-hidden rounded-2xl border border-olive/40 bg-paper/95 shadow-[0_10px_30px_-12px_rgba(69,23,47,0.35)] backdrop-blur-sm">
        {/* Expandable panel: video preview + volume. The video box is always in
            the DOM; collapsing just shrinks it so the music keeps going. */}
        <div
          className={`grid transition-[grid-template-rows] duration-300 ease-out ${m.expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="space-y-3 border-b border-olive/20 p-3">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-olive/30 bg-sage-light">
                {!m.configured && (
                  <div className="absolute inset-0 grid place-items-center p-4 text-center text-sm text-ink-soft">
                    <span>Your Bossa Nova video will appear here.</span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={m.toggleMute}
                  className="rounded-full p-1.5 text-olive-dark transition hover:bg-sage-light"
                  aria-label={m.muted ? 'Unmute' : 'Mute'}
                >
                  <VolumeIcon className="h-4 w-4" />
                </button>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={m.muted ? 0 : m.volume}
                  onChange={(e) => m.setVolume(Number(e.target.value))}
                  aria-label="Volume"
                  className="h-1.5 w-full cursor-pointer accent-plum"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Persistent iframe host. Positioned over the preview box when open,
            shrunk to an invisible 1px square when closed. */}
        <div
          ref={m.mountRef}
          className={
            m.expanded
              ? 'pointer-events-none absolute top-3 right-3 left-3 aspect-video overflow-hidden rounded-xl [&>iframe]:h-full [&>iframe]:w-full'
              : 'pointer-events-none absolute top-0 left-0 h-px w-px overflow-hidden opacity-0'
          }
          aria-hidden="true"
        />

        {/* Compact bar */}
        <div className="flex items-center gap-3 p-2.5 pr-2">
          <button
            type="button"
            onClick={m.toggle}
            disabled={disabled}
            aria-label={m.isPlaying ? 'Pause music' : 'Play music'}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-plum text-cream shadow-md transition duration-200 hover:scale-105 hover:bg-plum-deep active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
          >
            {busy && m.configured ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : m.isPlaying ? (
              <Pause className="h-5 w-5" fill="currentColor" />
            ) : (
              <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
            )}
          </button>
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1.5 truncate font-display text-[1.05rem] leading-tight font-semibold text-plum">
              {m.isPlaying && <Equalizer active />}
              <span className="truncate">{m.title}</span>
            </p>
            <p className="truncate text-xs text-ink-soft">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => m.setExpanded(!m.expanded)}
            aria-expanded={m.expanded}
            aria-label={m.expanded ? 'Hide player details' : 'Show player details'}
            className="rounded-full p-2 text-olive-dark transition hover:bg-sage-light"
          >
            {m.expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </aside>
  );
}
