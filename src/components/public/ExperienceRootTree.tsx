"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Locale } from "@/types/i18n";
import { pickLocalized } from "@/types/i18n";
import type { Dictionary } from "@/data/i18n";
import type { ExperienceItem } from "@/data/profile";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface ExperienceRootTreeProps {
  locale: Locale;
  copy: Dictionary["experience"];
  items: ExperienceItem[];
  education: string;
}

export function ExperienceRootTree({
  locale,
  copy,
  items,
  education,
}: ExperienceRootTreeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const treeRef = useRef<HTMLDivElement | null>(null);
  const rootsRef = useRef<SVGSVGElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    const tree = treeRef.current;
    const rootsSvg = rootsRef.current;
    if (!container || !tree || !rootsSvg) return undefined;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const trunkPaths = Array.from(
        tree.querySelectorAll<SVGPathElement>("[data-tree-draw]")
      );
      trunkPaths.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });

      const mobileTrunk = tree.querySelector<HTMLElement>("[data-mobile-trunk]");
      if (mobileTrunk) {
        gsap.set(mobileTrunk, { scaleY: 0, transformOrigin: "top center" });
      }

      if (trunkPaths.length > 0) {
        gsap.to(trunkPaths, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: tree,
            start: "top 78%",
            end: "bottom 65%",
            scrub: 0.65,
          },
        });
      }

      if (mobileTrunk) {
        gsap.to(mobileTrunk, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: tree,
            start: "top 78%",
            end: "bottom 65%",
            scrub: 0.65,
          },
        });
      }

      const branchRows = Array.from(
        container.querySelectorAll<HTMLElement>("[data-branch-row]")
      );
      branchRows.forEach((row) => {
        const isLeft = row.getAttribute("data-side") === "left";
        const card = row.querySelector<HTMLElement>("[data-tree-card]");
        const branchPaths = Array.from(
          row.querySelectorAll<SVGPathElement>("[data-branch-draw]")
        );
        const node = row.querySelector<HTMLElement>("[data-tree-node]");

        branchPaths.forEach((path) => {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        });

        if (node) {
          gsap.set(node, { scale: 0, opacity: 0 });
        }
        if (card) {
          gsap.set(card, { opacity: 0, x: isLeft ? -26 : 26, y: 14 });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 84%",
            once: true,
          },
        });

        if (node) {
          tl.to(node, {
            scale: 1,
            opacity: 1,
            duration: 0.35,
            ease: "back.out(2)",
          });
        }
        if (branchPaths.length > 0) {
          tl.to(
            branchPaths,
            {
              strokeDashoffset: 0,
              duration: 0.5,
              ease: "power2.out",
              stagger: 0.08,
            },
            "-=0.15"
          );
        }
        if (card) {
          tl.to(
            card,
            {
              opacity: 1,
              x: 0,
              y: 0,
              duration: 0.65,
              ease: "power3.out",
              clearProps: "transform",
            },
            "-=0.35"
          );
        }
      });

      const rootPaths = Array.from(
        rootsSvg.querySelectorAll<SVGPathElement>("[data-root-draw]")
      );
      rootPaths.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });

      const rootBuds = Array.from(
        rootsSvg.querySelectorAll<SVGCircleElement>("[data-root-bud]")
      );
      gsap.set(rootBuds, { scale: 0, opacity: 0, transformOrigin: "center" });

      if (rootPaths.length > 0) {
        gsap.to(rootPaths, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: rootsSvg,
            start: "top 88%",
            end: "bottom 72%",
            scrub: 0.55,
          },
        });
      }

      if (rootBuds.length > 0) {
        gsap.to(rootBuds, {
          scale: 1,
          opacity: 1,
          duration: 0.35,
          stagger: 0.05,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: rootsSvg,
            start: "top 80%",
            once: true,
          },
        });
      }

      const rootCard = container.querySelector<HTMLElement>("[data-root-card]");
      if (rootCard) {
        gsap.fromTo(
          rootCard,
          { opacity: 0, y: 24, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: rootCard,
              start: "top 90%",
              once: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative flex flex-col items-center">
      {/* Top Crown Seed Node */}
      <div className="relative z-10 flex flex-col items-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-crimson)]/35 bg-[var(--accent-soft)] px-4 py-1.5 font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[var(--accent-crimson)] shadow-sm">
          <span
            aria-hidden="true"
            className="h-2 w-2 rotate-45 bg-[var(--accent-crimson)]"
          />
          <span>{copy.canopyTag}</span>
        </span>
        <span
          aria-hidden="true"
          className="h-6 w-[2px] bg-gradient-to-b from-[#A82414] to-[#A82414]/60"
        />
      </div>

      {/* Central Growing Trunk + Branching Experience Nodes */}
      <div ref={treeRef} className="relative w-full py-2">
        {/* Desktop Organic Central Trunk SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 96 600"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden h-full w-24 -translate-x-1/2 md:block"
        >
          {/* Ghost guide line */}
          <path
            d="M48 0 C54 90, 42 180, 48 270 C54 360, 42 450, 48 540 L48 600"
            fill="none"
            stroke="#E6E0D8"
            strokeWidth="2.5"
          />
          {/* Intertwined secondary gold-stone root fiber */}
          <path
            data-tree-draw=""
            d="M48 0 C39 105, 57 210, 46 315 C37 415, 56 510, 48 600"
            fill="none"
            stroke="#E5B44A"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* Primary Crimson living trunk */}
          <path
            data-tree-draw=""
            d="M48 0 C54 90, 42 180, 48 270 C54 360, 42 450, 48 540 L48 600"
            fill="none"
            stroke="#A82414"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>

        {/* Mobile Left Spine */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-4 w-[2px] bg-[var(--border-hairline)] md:hidden"
        >
          <div
            data-mobile-trunk=""
            className="h-full w-full bg-gradient-to-b from-[#A82414] via-[#D9411E] to-[#A82414]"
          />
        </div>

        <div className="relative z-10 flex flex-col gap-10 md:gap-12">
          {items.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            const bullets =
              locale === "id" ? item.bullets_id : item.bullets_en;

            const cardMarkup = (
              <article
                data-tree-card=""
                className="group relative flex flex-col gap-3 rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[0_12px_32px_-20px_rgba(22,20,19,0.2)] transition-colors hover:border-[var(--accent-crimson)]/45 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[10.5px] font-semibold tracking-[0.05em] text-[var(--accent-crimson)]">
                    {pickLocalized(locale, item.period_en, item.period_id)}
                  </span>
                  <span className="font-mono text-[10.5px] font-medium text-[var(--ink-muted)]">
                    [ {String(idx + 1).padStart(2, "0")} ]
                  </span>
                </div>

                <div>
                  <h3 className="font-sans text-xl font-bold tracking-[-0.02em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-crimson)]">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-[var(--accent-crimson)]">
                    {item.company}
                  </p>
                </div>

                <ul className="mt-1 flex flex-col gap-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {bullets.map((bullet, bi) => (
                    <li key={bi} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-terracotta)]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );

            return (
              <div
                key={`${item.role}-${idx}`}
                data-branch-row=""
                data-side={isLeft ? "left" : "right"}
                className="relative grid grid-cols-1 items-center pl-11 md:grid-cols-[1fr_72px_1fr] md:pl-0"
              >
                {/* Mobile dot node on left spine */}
                <span
                  aria-hidden="true"
                  className="absolute top-8 left-[9px] h-3.5 w-3.5 rounded-full border-2 border-[#A82414] bg-[#FAF8F5] shadow-[0_0_0_4px_rgba(168,36,20,0.12)] md:hidden"
                />

                {/* Desktop Left Card Slot */}
                <div
                  className={cn(
                    "md:col-start-1",
                    !isLeft && "hidden md:block"
                  )}
                >
                  {isLeft && cardMarkup}
                </div>

                {/* Desktop Center Branch Tendril Column */}
                <div
                  aria-hidden="true"
                  className="relative hidden h-20 w-[72px] items-center justify-center md:col-start-2 md:flex"
                >
                  <svg
                    viewBox="0 0 72 80"
                    className="h-20 w-[72px] overflow-visible"
                    fill="none"
                  >
                    {isLeft ? (
                      <>
                        <path
                          data-branch-draw=""
                          d="M36 46 C26 46, 18 32, 0 32"
                          stroke="#A82414"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                        <path
                          data-branch-draw=""
                          d="M21 37 C18 28, 12 22, 7 20"
                          stroke="#D9411E"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                      </>
                    ) : (
                      <>
                        <path
                          data-branch-draw=""
                          d="M36 46 C46 46, 54 32, 72 32"
                          stroke="#A82414"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                        <path
                          data-branch-draw=""
                          d="M51 37 C54 28, 60 22, 65 20"
                          stroke="#D9411E"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                      </>
                    )}
                  </svg>
                  <span
                    data-tree-node=""
                    className="absolute top-[46px] left-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[2.5px] border-[#A82414] bg-[#FAF8F5] shadow-[0_0_0_5px_rgba(168,36,20,0.14)]"
                  />
                </div>

                {/* Desktop Right Card Slot */}
                <div
                  className={cn(
                    "md:col-start-3",
                    isLeft && "hidden md:block"
                  )}
                >
                  {!isLeft && cardMarkup}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Spreading Botanical Root Network SVG bridging Trunk → Education Foundation */}
      <svg
        ref={rootsRef}
        aria-hidden="true"
        viewBox="0 0 680 132"
        className="-mt-1 -mb-1 block h-[92px] w-full max-w-[680px] select-none sm:h-[120px]"
        fill="none"
      >
        {/* Faint static root base silhouette */}
        <path
          d="M340 0 C340 42, 340 82, 340 132 M340 18 C295 44, 240 62, 165 132 M340 18 C385 44, 440 62, 515 132"
          stroke="#E6E0D8"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Core deep taproot */}
        <path
          data-root-draw=""
          d="M340 0 C334 38, 348 76, 340 132"
          stroke="#161413"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Primary crimson spreading roots */}
        <path
          data-root-draw=""
          d="M340 12 C298 40, 242 54, 178 132"
          stroke="#A82414"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          data-root-draw=""
          d="M340 12 C382 40, 438 54, 502 132"
          stroke="#A82414"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Secondary terracotta lateral roots */}
        <path
          data-root-draw=""
          d="M340 24 C266 42, 164 56, 76 132"
          stroke="#D9411E"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          data-root-draw=""
          d="M340 24 C414 42, 516 56, 604 132"
          stroke="#D9411E"
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Fine gold capillary rootlets */}
        <path
          data-root-draw=""
          d="M276 48 C256 76, 268 104, 248 132"
          stroke="#E5B44A"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          data-root-draw=""
          d="M404 48 C424 76, 412 104, 432 132"
          stroke="#E5B44A"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          data-root-draw=""
          d="M210 64 C166 78, 152 106, 128 132"
          stroke="#C7BDB0"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          data-root-draw=""
          d="M470 64 C514 78, 528 106, 552 132"
          stroke="#C7BDB0"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          data-root-draw=""
          d="M340 58 C318 82, 314 108, 302 132"
          stroke="#D9411E"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          data-root-draw=""
          d="M340 58 C362 82, 366 108, 378 132"
          stroke="#D9411E"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Delicate junction buds */}
        <circle data-root-bud="" cx="340" cy="12" r="4" fill="#A82414" />
        <circle data-root-bud="" cx="276" cy="48" r="3" fill="#D9411E" />
        <circle data-root-bud="" cx="404" cy="48" r="3" fill="#D9411E" />
        <circle data-root-bud="" cx="210" cy="64" r="2.6" fill="#E5B44A" />
        <circle data-root-bud="" cx="470" cy="64" r="2.6" fill="#E5B44A" />
        <circle data-root-bud="" cx="340" cy="58" r="3.2" fill="#161413" stroke="#FAF8F5" strokeWidth="1.2" />
      </svg>

      {/* Grounded Education & Foundation Card */}
      <div
        data-root-card=""
        className="relative mx-auto w-full max-w-[760px] overflow-hidden rounded-[22px] border border-[#292524] bg-[#161413] px-6 py-6 text-center text-[#FAF8F5] shadow-[0_20px_48px_-24px_rgba(22,20,19,0.45)] sm:px-8 sm:py-7"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#D9411E] to-transparent"
        />
        <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
          <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#F27A5E]">
            {copy.rootTag}
          </span>
          <span className="text-[#57534E]">&middot;</span>
          <span className="font-mono text-[10px] tracking-[0.08em] text-[#A8A29E]">
            {copy.educationTag}
          </span>
        </div>
        <p className="font-sans text-base font-semibold leading-snug text-[#FAF8F5] sm:text-lg">
          {education}
        </p>
      </div>
    </div>
  );
}
