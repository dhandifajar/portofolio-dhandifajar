"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-canvas)] px-6 text-center">
      <span className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--accent-crimson)]">
        [ 500 / UNEXPECTED ERROR ]
      </span>
      <h1 className="mt-4 font-sans text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--ink-primary)]">
        Something went{" "}
        <span className="font-serif text-[1.15em] font-normal italic text-[var(--accent-crimson)]">
          wrong.
        </span>
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
        Please try again in a moment, or return to the homepage.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-[var(--accent-crimson)] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-crimson-hover)] cursor-pointer"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
