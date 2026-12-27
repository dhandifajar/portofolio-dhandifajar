"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/types/i18n";
import { cn } from "@/lib/utils";

interface LocaleSwitcherProps {
  locale: Locale;
  variant?: "light" | "dark";
  className?: string;
}

export function LocaleSwitcher({
  locale,
  variant = "light",
  className,
}: LocaleSwitcherProps) {
  const pathname = usePathname() || "/";
  const basePath = pathname.startsWith("/id")
    ? pathname.slice(3) || "/"
    : pathname;

  const enHref = basePath;
  const idHref = basePath === "/" ? "/id" : `/id${basePath}`;

  const isDark = variant === "dark";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border p-1",
        isDark
          ? "border-white/15 bg-white/5"
          : "border-[var(--border-hairline)] bg-[var(--bg-surface)]",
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
            ? isDark
              ? "bg-[#FAF8F5] text-[#161413]"
              : "bg-[var(--bg-subtle)] text-[var(--ink-primary)]"
            : isDark
              ? "text-[#A8A29E] hover:text-[#FAF8F5]"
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
            ? isDark
              ? "bg-[#FAF8F5] text-[#161413]"
              : "bg-[var(--bg-subtle)] text-[var(--ink-primary)]"
            : isDark
              ? "text-[#A8A29E] hover:text-[#FAF8F5]"
              : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
        )}
        aria-current={locale === "id" ? "true" : undefined}
      >
        ID
      </Link>
    </div>
  );
}
