/**
 * The shell shared by every page. Navbar, Footer and the MusicProvider /
 * MusicPlayer live here, OUTSIDE the routed page, so they never unmount
 * while you move between pages. Only the page in the middle is swapped
 * (with a gentle fade).
 */
import { useState } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import { MusicProvider } from '../music/MusicContext';
import MusicPlayer from '../music/MusicPlayer';

/** Keeps the old page on screen while it fades out. */
function FrozenOutlet() {
  const outlet = useOutlet();
  const [frozen] = useState(outlet);
  return frozen;
}

export default function Layout() {
  const { pathname } = useLocation();
  return (
    <MusicProvider>
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-plum px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <div className="flex min-h-screen flex-col overflow-x-clip">
        <Navbar />
        <main id="main" className="flex-1">
          <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <FrozenOutlet />
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
      <MusicPlayer />
    </MusicProvider>
  );
}
