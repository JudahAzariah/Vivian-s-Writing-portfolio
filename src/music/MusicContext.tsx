/**
 * Global background-music engine.
 *
 * <MusicProvider> is mounted ONCE in the site Layout, outside the routed
 * pages, so the YouTube player is never unmounted when you navigate — the
 * song keeps playing from Home → Revisions → Reflections without restarting.
 *
 * Playback only starts when the visitor presses Play (browsers block
 * autoplay with sound, and we respect that).
 *
 * Session memory (sessionStorage, cleared when the tab is closed):
 * volume, mute, whether the player panel is open, the playback position, and
 * whether the visitor had the music on — so after a page refresh the player
 * offers "Resume" from the same spot.
 */
import { createContext, useCallback, useContext, useEffect, useRef, useState, type Context, type ReactNode, type RefObject } from 'react';
import { music } from '../content/site';
import { loadYouTubeAPI, parseYouTubeId, type YTPlayer } from './youtube';

export type MusicStatus = 'unconfigured' | 'loading' | 'ready' | 'buffering' | 'playing' | 'paused' | 'error';

type Saved = { volume?: number; muted?: boolean; expanded?: boolean; time?: number; wasPlaying?: boolean };
const KEY = 'readywriter-music';
const readSaved = (): Saved => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || '{}');
  } catch {
    return {};
  }
};
const writeSaved = (patch: Saved) => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ ...readSaved(), ...patch }));
  } catch {
    /* storage unavailable (private mode) — ignore */
  }
};

type MusicCtx = {
  status: MusicStatus;
  isPlaying: boolean;
  configured: boolean;
  canResume: boolean;
  volume: number;
  muted: boolean;
  expanded: boolean;
  title: string;
  artist: string;
  toggle: () => void;
  setVolume: (v: number) => void;
  toggleMute: () => void;
  setExpanded: (v: boolean) => void;
  mountRef: RefObject<HTMLDivElement | null>;
};

// Kept on globalThis so the context survives live-reloads while you edit site.ts.
const g = globalThis as { __readywriterMusicCtx?: Context<MusicCtx | null> };
const Ctx = (g.__readywriterMusicCtx ??= createContext<MusicCtx | null>(null));

export function useMusic() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useMusic must be used inside <MusicProvider>');
  return c;
}

const videoId = parseYouTubeId(music.youtubeUrl);

export function MusicProvider({ children }: { children: ReactNode }) {
  const saved = useRef(readSaved()).current;
  const [status, setStatus] = useState<MusicStatus>(videoId ? 'loading' : 'unconfigured');
  const [volume, setVolumeState] = useState<number>(saved.volume ?? music.volume);
  const [muted, setMuted] = useState<boolean>(saved.muted ?? false);
  const [expanded, setExpandedState] = useState<boolean>(saved.expanded ?? false);
  const [canResume, setCanResume] = useState<boolean>(!!saved.wasPlaying && (saved.time ?? 0) > 1);
  const [videoTitle, setVideoTitle] = useState('');
  const playerRef = useRef<YTPlayer | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const settings = useRef({ volume, muted });
  settings.current = { volume, muted };

  // Create the player once.
  useEffect(() => {
    if (!videoId) return;
    let cancelled = false;
    loadYouTubeAPI()
      .then((YT) => {
        const host = mountRef.current;
        if (cancelled || !host) return;
        const el = document.createElement('div');
        host.appendChild(el);
        playerRef.current = new YT.Player(el, {
          videoId,
          width: '100%',
          height: '100%',
          playerVars: {
            start: Math.floor(saved.time ?? 0),
            loop: 1,
            playlist: videoId, // required for loop to work on a single video
            controls: 0,
            rel: 0,
            playsinline: 1,
            modestbranding: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (e) => {
              const data = e.target.getVideoData?.();
              if (data?.title) setVideoTitle(data.title);
              e.target.setVolume(settings.current.volume);
              if (settings.current.muted) e.target.mute();
              setStatus('ready');
            },
            onStateChange: (e) => {
              const S = YT.PlayerState;
              if (e.data === S.PLAYING) {
                setStatus('playing');
                setCanResume(false);
                writeSaved({ wasPlaying: true });
              } else if (e.data === S.PAUSED) setStatus('paused');
              else if (e.data === S.BUFFERING) setStatus((s) => (s === 'playing' ? s : 'buffering'));
              else if (e.data === S.CUED) setStatus('ready');
            },
            onError: () => setStatus('error'),
          },
        });
      })
      .catch(() => !cancelled && setStatus('error'));
    return () => {
      cancelled = true;
      playerRef.current?.destroy();
      playerRef.current = null;
      if (mountRef.current) mountRef.current.innerHTML = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Remember the playback position while playing.
  useEffect(() => {
    if (status !== 'playing') return;
    const id = window.setInterval(() => {
      const t = playerRef.current?.getCurrentTime?.();
      if (typeof t === 'number') writeSaved({ time: t });
    }, 3000);
    return () => window.clearInterval(id);
  }, [status]);

  const toggle = useCallback(() => {
    const p = playerRef.current;
    if (!p) return;
    if (status === 'playing' || status === 'buffering') {
      p.pauseVideo();
      setStatus('paused');
      writeSaved({ wasPlaying: false, time: p.getCurrentTime() });
    } else {
      p.playVideo(); // user gesture → allowed by the browser
      setStatus('buffering');
    }
  }, [status]);

  const setVolume = useCallback((v: number) => {
    setVolumeState(v);
    writeSaved({ volume: v });
    const p = playerRef.current;
    if (!p) return;
    p.setVolume(v);
    if (v > 0 && settings.current.muted) {
      p.unMute();
      setMuted(false);
      writeSaved({ muted: false });
    }
  }, []);

  const toggleMute = useCallback(() => {
    const next = !settings.current.muted;
    setMuted(next);
    writeSaved({ muted: next });
    if (next) playerRef.current?.mute();
    else playerRef.current?.unMute();
  }, []);

  const setExpanded = useCallback((v: boolean) => {
    setExpandedState(v);
    writeSaved({ expanded: v });
  }, []);

  return (
    <Ctx.Provider
      value={{
        status,
        isPlaying: status === 'playing' || status === 'buffering',
        configured: !!videoId,
        canResume,
        volume,
        muted,
        expanded,
        title: music.songTitle || videoTitle || 'Background Music',
        artist: music.artist,
        toggle,
        setVolume,
        toggleMute,
        setExpanded,
        mountRef,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}
