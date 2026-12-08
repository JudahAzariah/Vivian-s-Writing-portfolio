import { Link } from 'react-router-dom';
import { site } from '../content/site';
import Divider from './Divider';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-olive/25 bg-sage-light/70 pb-28 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 pt-10 text-center sm:px-8">
        <Divider className="mb-5" />
        <Link to="/" className="font-script text-4xl text-plum transition hover:text-plum-deep">
          {site.title}
        </Link>
        <p className="mt-2 font-display text-lg tracking-[0.2em] text-olive-dark uppercase">{site.footerTerm}</p>
        {site.author && <p className="mt-1 text-sm text-ink-soft">{site.author}</p>}
        <nav aria-label="Footer" className="mt-5 flex justify-center gap-6 text-sm text-ink-soft">
          <Link to="/" className="hover:text-plum hover:underline">Home</Link>
          <Link to="/goals" className="hover:text-plum hover:underline">Goals</Link>
          <Link to="/revisions" className="hover:text-plum hover:underline">Revisions</Link>
          <Link to="/reflections" className="hover:text-plum hover:underline">Reflections</Link>
        </nav>
      </div>
    </footer>
  );
}
