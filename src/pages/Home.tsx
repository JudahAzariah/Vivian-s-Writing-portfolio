import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { home, site } from '../content/site';
import { Equalizer } from '../music/MusicPlayer';
import { useMusic } from '../music/MusicContext';
import FramedPhoto from '../components/FramedPhoto';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.1 * i, ease: 'easeOut' as const } }),
};

function HeroPhoto() {
  return <FramedPhoto src={home.heroImage} alt={home.heroImageAlt} caption={home.heroImageCaption} citation={home.heroImageCitation} priority />;
}

function MoodCard() {
  const m = useMusic();
  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-olive/30 bg-paper p-8 text-center shadow-sm sm:p-10">
      <p className="mb-2 font-display text-sm font-semibold tracking-[0.3em] text-olive-dark uppercase">Theme &amp; Mood</p>
      <h2 className="font-script text-5xl text-plum sm:text-6xl">A Little Bossa Nova</h2>
      <p className="mx-auto mt-4 max-w-xl text-ink-soft">
        Writing has a rhythm, and so does reading. Press play for some soft background music while you explore. It keeps playing as you move
        between pages.
      </p>
      <div className="mt-7 inline-flex max-w-full items-center gap-4 rounded-full border border-olive/30 bg-cream py-2 pr-6 pl-2">
        <button
          type="button"
          onClick={m.toggle}
          disabled={!m.configured || m.status === 'loading' || m.status === 'error'}
          aria-label={m.isPlaying ? 'Pause music' : 'Play music'}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-plum text-cream transition hover:scale-105 hover:bg-plum-deep active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {m.isPlaying ? <Pause className="h-5 w-5" fill="currentColor" /> : <Play className="ml-0.5 h-5 w-5" fill="currentColor" />}
        </button>
        <span className="min-w-0 text-left">
          <span className="flex items-center gap-2 font-display text-lg font-semibold text-plum">
            {m.isPlaying && <Equalizer active />}
            <span className="truncate">{m.title}</span>
          </span>
          <span className="block text-xs text-ink-soft">{m.configured ? m.artist : 'Song link coming soon'}</span>
        </span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="mx-auto grid max-w-6xl items-center gap-16 px-5 pt-12 pb-20 sm:px-8 md:grid-cols-[1.1fr_1fr] md:pt-20">
        <div className="text-center md:text-left">
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={0} className="mb-4 font-display text-sm font-semibold tracking-[0.3em] text-olive-dark uppercase">
            {home.eyebrow}
          </motion.p>
          <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1} className="font-script text-[3.4rem] leading-[1.05] text-plum sm:text-7xl lg:text-[5.2rem]">
            {site.title}
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={3} className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-ink-soft md:mx-0">
            {home.welcome}
          </motion.p>
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={4} className="mt-9 flex flex-wrap justify-center gap-3 md:justify-start">
            <Link
              to="/revisions"
              className="inline-flex items-center gap-2 rounded-full bg-plum px-6 py-3 font-display text-lg font-semibold text-cream shadow-md transition hover:-translate-y-0.5 hover:bg-plum-deep hover:shadow-lg"
            >
              Explore Revisions
            </Link>
            <Link
              to="/reflections"
              className="inline-flex items-center gap-2 rounded-full border-2 border-olive px-6 py-3 font-display text-lg font-semibold text-olive-dark transition hover:-translate-y-0.5 hover:bg-olive hover:text-cream"
            >
              Read Reflections
            </Link>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.25 }}>
          <HeroPhoto />
        </motion.div>
      </section>

      {/* ───────── THEME & MOOD (music) ───────── */}
      <section aria-label="Theme and mood" className="px-5 sm:px-8">
        <MoodCard />
      </section>
    </>
  );
}
