import { ArrowUpRight, Globe, Mail } from "lucide-react";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import type { Locale } from "@/types/i18n";
import { pickLocalized } from "@/types/i18n";
import type { Dictionary } from "@/data/i18n";
import { profileData, type SocialAccountItem } from "@/data/profile";
import { AboutMarkerStatement } from "./AboutMarkerStatement";
import { CopyEmailButton } from "./CopyEmailButton";
import { LanyardShowcase } from "./LanyardShowcase";

interface AboutSectionProps {
  locale: Locale;
  copy: Dictionary["about"];
  email: string;
  githubUrl: string | null;
  linkedinUrl: string | null;
}

type SocialLinkPlatform = SocialAccountItem["platform"] | "github" | "linkedin" | "email";

interface ResolvedSocialLink {
  platform: SocialLinkPlatform;
  label: string;
  handle: string;
  href: string;
  external: boolean;
}

function parseGithubHandle(url: string): string {
  try {
    const seg = new URL(url).pathname.split("/").filter(Boolean)[0];
    return seg ? `@${seg}` : url;
  } catch {
    return url;
  }
}

function parseLinkedinHandle(url: string): string {
  try {
    const parts = new URL(url).pathname.split("/").filter(Boolean);
    if (parts[0] === "in" && parts[1]) return `in/${parts[1]}`;
    return parts.join("/") || url;
  } catch {
    return url;
  }
}

function SocialPlatformIcon({ platform }: { platform: SocialLinkPlatform }) {
  switch (platform) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="h-4 w-4" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "threads":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="h-4 w-4" aria-hidden="true">
          <path d="M19 12a7 7 0 1 0-2.6 5.45M15 12c0 2.2-1.34 3.5-3 3.5S9 14.2 9 12s1.34-3.5 3-3.5c1.66 0 3 1.3 3 3.5Zm0 0v1.25a2.25 2.25 0 0 0 4.5 0V12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M21.582 6.186a2.506 2.506 0 0 0-1.768-1.768C18.254 4 12 4 12 4s-6.254 0-7.814.418A2.506 2.506 0 0 0 2.418 6.186C2 7.746 2 12 2 12s0 4.254.418 5.814a2.506 2.506 0 0 0 1.768 1.768C5.746 20 12 20 12 20s6.254 0 7.814-.418a2.506 2.506 0 0 0 1.768-1.768C22 16.254 22 12 22 12s0-4.254-.418-5.814ZM10 15.464V8.536L16 12l-6 3.464Z" />
        </svg>
      );
    case "email":
      return <Mail className="h-4 w-4" aria-hidden="true" />;
    case "website":
    default:
      return <Globe className="h-4 w-4" aria-hidden="true" />;
  }
}

export function AboutSection({
  locale,
  copy,
  email,
  githubUrl,
  linkedinUrl,
}: AboutSectionProps) {
  const socialLinks: ResolvedSocialLink[] = [];

  if (githubUrl) {
    socialLinks.push({
      platform: "github",
      label: "GitHub",
      handle: parseGithubHandle(githubUrl),
      href: githubUrl,
      external: true,
    });
  }

  if (linkedinUrl) {
    socialLinks.push({
      platform: "linkedin",
      label: "LinkedIn",
      handle: parseLinkedinHandle(linkedinUrl),
      href: linkedinUrl,
      external: true,
    });
  }

  for (const extra of profileData.socials) {
    socialLinks.push({
      platform: extra.platform,
      label: extra.label,
      handle: extra.handle,
      href: extra.url,
      external: true,
    });
  }

  socialLinks.push({
    platform: "email",
    label: "Email",
    handle: email,
    href: `mailto:${email}`,
    external: false,
  });

  return (
    <section id="about" className="pt-0 pb-14 sm:pb-16">
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-5 lg:col-span-5">
          <AnimatedContent
            direction="horizontal"
            reverse={true}
            distance={28}
            duration={0.75}
            threshold={0.12}
          >
            <LanyardShowcase
              hint={copy.lanyardHint}
              portraitSrc="/images/dhandi-portrait.jpg"
              name={profileData.name}
              role="Fullstack SWE"
            />
          </AnimatedContent>

          <AnimatedContent distance={20} duration={0.6} delay={0.08} threshold={0.12}>
            <div className="flex flex-col gap-3.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 shadow-[0_1px_2px_rgba(22,20,19,0.03)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--accent-crimson)]">
                  {copy.findMeHeading}
                </span>
                <CopyEmailButton
                  variant="link"
                  email={email}
                  label={copy.copyEmail}
                  copiedLabel={copy.emailCopied}
                />
              </div>

              <p className="text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                {copy.findMeSub}
              </p>

              <ul className="flex flex-col gap-2" role="list">
                {socialLinks.map((item) => (
                  <li key={`${item.platform}-${item.href}`}>
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-crimson)]/45 hover:bg-[var(--bg-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-crimson)]/40"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors group-hover:border-[var(--accent-crimson)]/35 group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent-crimson)]">
                          <SocialPlatformIcon platform={item.platform} />
                        </span>
                        <span className="flex min-w-0 flex-col leading-tight">
                          <span className="text-[13px] font-bold text-[var(--ink-primary)]">
                            {item.label}
                          </span>
                          <span className="truncate font-mono text-[11px] text-[var(--ink-muted)]">
                            {item.handle}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-crimson)]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedContent>
        </div>

        <div className="flex flex-col gap-7 pt-4 sm:pt-8 lg:col-span-7 lg:pt-14">
          <AboutMarkerStatement
            tag={copy.tag}
            titleSans={copy.titleSans}
            titleSerif={copy.titleSerif}
            bio={copy.markerBio}
            replayLabel={copy.replayMarks}
          />

          <AnimatedContent
            distance={18}
            duration={0.55}
            stagger={0.08}
            threshold={0.12}
            className="grid grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {copy.facts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-col gap-1 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5"
              >
                <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-[var(--ink-muted)]">
                  {fact.label}
                </span>
                <span className="text-[14px] font-bold text-[var(--ink-primary)]">
                  {fact.value}
                </span>
              </div>
            ))}
          </AnimatedContent>

          <div className="flex flex-col gap-3 pt-1">
            <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--accent-crimson)]">
              {copy.principlesHeading}
            </span>

            <AnimatedContent
              distance={20}
              duration={0.6}
              stagger={0.09}
              threshold={0.12}
              className="flex flex-col gap-3"
            >
              {profileData.principles.map((item) => (
                <div
                  key={item.number}
                  className="group flex items-start gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 transition-colors hover:border-[var(--accent-crimson)]/40"
                >
                  <span className="shrink-0 font-mono text-xs font-semibold text-[var(--accent-crimson)] pt-0.5">
                    [ {item.number} ]
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-[15px] font-bold text-[var(--ink-primary)]">
                      {pickLocalized(locale, item.title_en, item.title_id)}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {pickLocalized(
                        locale,
                        item.description_en,
                        item.description_id
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </AnimatedContent>
          </div>
        </div>
      </div>
    </section>
  );
}
