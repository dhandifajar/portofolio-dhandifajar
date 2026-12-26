import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-canvas)] px-6 text-center">
      <span className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--accent-crimson)]">
        [ 404 / NOT FOUND ]
      </span>
      <h1 className="mt-4 font-sans text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[var(--ink-primary)]">
        Page not{" "}
        <span className="font-serif text-[1.15em] font-normal italic text-[var(--accent-crimson)]">
          found.
        </span>
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
        The page or case study you are looking for does not exist or may still be in draft.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-[var(--ink-primary)] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#292524]"
        >
          Back to Home
        </Link>
        <Link
          href="/projects"
          className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
        >
          View Projects
        </Link>
      </div>
    </main>
  );
}
