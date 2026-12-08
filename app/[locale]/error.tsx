'use client';

import Link from 'next/link';

export default function LocaleError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="font-heading text-2xl font-bold text-maroon sm:text-3xl">
        Something went wrong
      </h1>
      <p className="mt-3 text-sm text-ink-muted">
        Please try reloading this page or return to the Sri Amman Mess homepage.
      </p>
      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-maroon px-5 py-2.5 text-sm font-semibold text-white hover:bg-maroon-dark"
        >
          Try Again
        </button>
        <Link
          href="/en"
          className="rounded-full border border-maroon/25 bg-white px-5 py-2.5 text-sm font-semibold text-maroon hover:bg-cream-dark"
        >
          Homepage
        </Link>
      </div>
    </section>
  );
}
