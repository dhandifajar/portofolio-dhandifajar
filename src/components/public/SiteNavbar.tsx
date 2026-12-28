"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback } from "react";
import { ArrowDown } from "lucide-react";
import { StaggeredMenu } from "@/components/reactbits/StaggeredMenu";
import { LocaleSwitcher } from "./LocaleSwitcher";
import type { Locale } from "@/types/i18n";
import type { Dictionary } from "@/data/i18n";

interface SiteNavbarProps {
  locale: Locale;
  copy: Dictionary["nav"];
  cvUrl: string | null;
  email: string;
  githubUrl: string | null;
  linkedinUrl: string | null;
}

export function SiteNavbar({
  locale,
  copy,
  cvUrl,
  email,
  githubUrl,
  linkedinUrl,
}: SiteNavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const prefix = locale === "id" ? "/id" : "";
  const homeHref = prefix || "/";

  const handleNavigate = useCallback(
    (link: string) => {
      const [rawBase, hash] = link.split("#");
      const targetBase = rawBase || "/";

      if (hash && pathname === targetBase) {
        const el = document.getElementById(hash);
        if (el) {
          const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches;
          el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
          window.history.replaceState(null, "", `${targetBase}#${hash}`);
          return;
        }
      }

      if (!hash && pathname === targetBase) {
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        return;
      }

      router.push(link);
    },
    [pathname, router]
  );

  const items = [
    { label: copy.home, ariaLabel: copy.home, link: homeHref },
    { label: copy.coreStack, ariaLabel: copy.coreStack, link: `${homeHref}#stack` },
    { label: copy.about, ariaLabel: copy.about, link: `${homeHref}#about` },
    { label: copy.projects, ariaLabel: copy.projects, link: `${prefix}/projects` },
    { label: copy.experience, ariaLabel: copy.experience, link: `${homeHref}#experience` },
    { label: copy.activity, ariaLabel: copy.activity, link: `${homeHref}#activity` },
    { label: copy.contact, ariaLabel: copy.contact, link: `${homeHref}#contact` },
  ];

  const socialItems = [
    ...(githubUrl ? [{ label: "GitHub ↗", link: githubUrl }] : []),
    ...(linkedinUrl ? [{ label: "LinkedIn ↗", link: linkedinUrl }] : []),
    { label: "Email", link: `mailto:${email}` },
  ];

  return (
    <StaggeredMenu
      isFixed={true}
      position="right"
      colors={["#D9411E", "#A82414"]}
      accentColor="#A82414"
      menuButtonColor="#FFFFFF"
      openMenuButtonColor="#FFFFFF"
      changeMenuColorOnOpen={false}
      menuLabel={copy.menu}
      closeLabel={copy.close}
      navLabel={copy.navLabel}
      socialsTitle={copy.socialsTitle}
      wheelHint={copy.wheelHint}
      jumpLabel={copy.jumpLabel}
      onNavigate={handleNavigate}
      items={items}
      socialItems={socialItems}
      displaySocials={true}
      displayItemNumbering={true}
      logoSlot={
        <Link
          href={homeHref}
          className="inline-flex items-center gap-3 text-[var(--ink-primary)] no-underline"
        >
          <span className="inline-flex items-baseline gap-1">
            <span className="font-sans text-[19px] font-bold tracking-[-0.04em]">
              dhandi
            </span>
            <span className="font-serif text-[23px] italic leading-none text-[var(--accent-crimson)]">
              fajar
            </span>
          </span>
          <span className="hidden sm:inline font-mono text-[11px] text-[var(--ink-muted)]">
            [ 2026 ]
          </span>
        </Link>
      }
      headerRightSlot={
        <>
          <LocaleSwitcher locale={locale} className="hidden sm:inline-flex" />
          <a
            href={cvUrl || `${homeHref}#contact`}
            target={cvUrl ? "_blank" : undefined}
            rel={cvUrl ? "noopener noreferrer" : undefined}
            className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-[13px] font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
          >
            <span>{copy.downloadCv}</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </>
      }
    />
  );
}
