import Link from 'next/link';
import { UtensilsCrossed } from 'lucide-react';

export default function LocaleNotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <p className="font-heading text-6xl font-bold text-maroon">404</p>
      <h1 className="mt-4 font-heading text-2xl font-bold text-ink sm:text-3xl">
        Page Not Found | பக்கம் கிடைக்கவில்லை
      </h1>
      <p className="mt-3 text-base text-ink-muted">
        The page you are looking for could not be found. Explore our menu or return to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/en"
          className="rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark"
        >
          Go to Homepage
        </Link>
        <Link
          href="/en/menu"
          className="inline-flex items-center gap-2 rounded-full border border-maroon/25 bg-white px-6 py-3 text-sm font-semibold text-maroon transition-colors hover:bg-cream-dark"
        >
          <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
          <span>View Food Menu</span>
        </Link>
      </div>
    </section>
  );
}
