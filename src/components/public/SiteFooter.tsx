import type { Locale } from "@/types/i18n";
import type { Dictionary } from "@/data/i18n";
import { profileData } from "@/data/profile";
import { LocaleSwitcher } from "./LocaleSwitcher";

interface SiteFooterProps {
  locale: Locale;
  copy: Dictionary["footer"];
}

export function SiteFooter({ locale, copy }: SiteFooterProps) {
  return (
    <footer className="mt-auto pb-10 pt-4">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-between gap-4 border-t border-[var(--border-hairline)] px-5 pt-6 sm:flex-row sm:px-8">
        <p className="text-[13px] text-[var(--ink-muted)]">
          &copy; {profileData.year} {profileData.name}
        </p>
        <p className="font-mono text-[11px] text-[var(--ink-muted)]">
          {copy.builtWith}
        </p>
        <LocaleSwitcher locale={locale} />
      </div>
    </footer>
  );
}
