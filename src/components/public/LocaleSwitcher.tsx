"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/types/i18n";
import { cn } from "@/lib/utils";

interface LocaleSwitcherProps {
  locale: Locale;
  className?: string;
}

export function LocaleSwitcher({ locale, className }: LocaleSwitcherProps) {
  const pathname = usePathname() || "/";
  const basePath = pathname.startsWith("/id")
    ? pathname.slice(3) || "/"
    : pathname;

  const enHref = basePath;
  const idHref = basePath === "/" ? "/id" : `/id${basePath}`;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1",
        className
      )}
      role="group"
      aria-label="Language switcher"
    >
      <Link
        href={enHref}
        className={cn(
          "rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors",
          locale === "en"
            ? "bg-[var(--bg-subtle)] text-[var(--ink-primary)]"
            : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
        )}
        aria-current={locale === "en" ? "true" : undefined}
      >
        EN
      </Link>
      <Link
        href={idHref}
        className={cn(
          "rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors",
          locale === "id"
            ? "bg-[var(--bg-subtle)] text-[var(--ink-primary)]"
            : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
        )}
        aria-current={locale === "id" ? "true" : undefined}
      >
        ID
      </Link>
    </div>
  );
}
