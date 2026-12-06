import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="font-script text-6xl text-plum">Page not found</h1>
      <p className="mt-4 text-ink-soft">This page doesn’t exist. Let’s head back.</p>
      <Link to="/" className="mt-8 inline-block rounded-full bg-plum px-6 py-3 font-display text-lg font-semibold text-cream transition hover:bg-plum-deep">
        Back to Home
      </Link>
    </section>
  );
}
