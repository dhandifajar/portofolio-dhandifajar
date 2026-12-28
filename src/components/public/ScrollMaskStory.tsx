"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { Dictionary } from "@/data/i18n";

interface ScrollMaskStoryProps {
  copy: Dictionary["scrollMask"];
  imageSrc: string;
}

function clamp01(value: number) {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

function easeOutCubic(t: number) {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

/**
 * Scroll-driven circular aperture reveal bridging About Me into Selected Works.
 * Pure GPU-composited `mask-image: radial-gradient(...)` & CSS custom properties
 * updated directly on DOM refs (zero React re-renders during scroll, zero WebGL).
 */
export function ScrollMaskStory({ copy, imageSrc }: ScrollMaskStoryProps) {
  const reducedMotion = useReducedMotion();
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const runway = runwayRef.current;
    const stage = stageRef.current;
    if (!runway || !stage || reducedMotion) return undefined;

    let visible = false;
    let scrollAttached = false;
    let raf = 0;
    let targetP = 0;
    let currentP = 0;

    const applyProgress = (p: number) => {
      const eased = easeOutCubic(p);
      const maskR = 15 + eased * 69;
      const maskF = 7 + eased * 7;
      const imgScale = 1.14 - eased * 0.14;
      const copyO = clamp01((p - 0.3) / 0.42);
      const copyY = (1 - easeOutCubic(copyO)) * 22;
      const cueO = clamp01(1 - p / 0.28);

      stage.style.setProperty("--mask-r", `${maskR.toFixed(2)}vmax`);
      stage.style.setProperty("--mask-f", `${maskF.toFixed(2)}vmax`);
      stage.style.setProperty("--img-scale", imgScale.toFixed(4));
      stage.style.setProperty("--copy-o", copyO.toFixed(4));
      stage.style.setProperty("--copy-y", `${copyY.toFixed(2)}px`);
      stage.style.setProperty("--cue-o", cueO.toFixed(4));
    };

    const readProgress = () => {
      const rect = runway.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      return clamp01(-rect.top / scrollable);
    };

    const tick = () => {
      raf = 0;
      if (!visible || document.hidden) return;
      currentP += (targetP - currentP) * 0.14;
      const done = Math.abs(targetP - currentP) < 0.001;
      if (done) currentP = targetP;
      applyProgress(currentP);
      if (!done) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!visible || document.hidden || raf) return;
      raf = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      targetP = readProgress();
      schedule();
    };

    const setScrollListening = (active: boolean) => {
      if (active && !scrollAttached) {
        scrollAttached = true;
        window.addEventListener("scroll", onScroll, { passive: true });
      } else if (!active && scrollAttached) {
        scrollAttached = false;
        window.removeEventListener("scroll", onScroll);
      }
    };

    const onVisibility = () => {
      if (!document.hidden && visible) {
        targetP = readProgress();
        schedule();
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        setScrollListening(visible);
        if (visible) {
          targetP = readProgress();
          schedule();
        } else if (raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { rootMargin: "150px" }
    );
    io.observe(runway);

    document.addEventListener("visibilitychange", onVisibility);

    targetP = readProgress();
    currentP = targetP;
    applyProgress(currentP);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      setScrollListening(false);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reducedMotion]);

  const bottomSeam = (
    <div aria-hidden="true" className="relative z-20 w-full overflow-hidden">
      <div
        className="h-[12px] w-full"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to right, #161413 0 12px, #A82414 12px 24px)",
        }}
      />
      <div
        className="h-[12px] w-full"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to right, #D9411E 0 12px, #EAE3D8 12px 24px)",
        }}
      />
    </div>
  );

  if (reducedMotion) {
    return (
      <section className="relative w-full overflow-hidden bg-[var(--bg-canvas)]">
        <div className="mx-auto w-full max-w-[1200px] px-5 py-10 sm:px-8 sm:py-12">
          <div className="relative flex min-h-[340px] w-full items-center justify-center overflow-hidden rounded-[24px] sm:min-h-[420px]">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_45%,rgba(217,65,30,0.42)_0%,rgba(22,20,19,0.9)_72%)]" />
            <Image
              src={imageSrc}
              alt={copy.imageAlt}
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              quality={82}
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(22,20,19,0.52)_0%,rgba(22,20,19,0.22)_55%,rgba(22,20,19,0.62)_100%)]"
            />
            <div className="relative z-10 flex max-w-[780px] flex-col items-center gap-3 px-6 text-center">
              <span className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#F5CC65]">
                {copy.tag}
              </span>
              <h2 className="flex flex-wrap items-baseline justify-center gap-x-3 font-sans text-[clamp(2.2rem,5.5vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#FAF8F5]">
                <span>{copy.titleSans}</span>
                <span className="font-serif text-[1.15em] font-normal italic text-[#F5CC65]">
                  {copy.titleSerif}
                </span>
              </h2>
              <p className="max-w-[46ch] text-sm leading-relaxed text-[#E7E5E4] sm:text-base">
                {copy.subtitle}
              </p>
            </div>
          </div>
        </div>
        {bottomSeam}
      </section>
    );
  }

  return (
    <section
      ref={runwayRef}
      className="relative flex w-full flex-col bg-[var(--bg-canvas)]"
    >
      <div className="relative h-[165vh] w-full bg-[var(--bg-canvas)]">
        <div
          ref={stageRef}
          className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-[var(--bg-canvas)]"
        >
          {/* Feathered circular aperture layer */}
          <div
            className="absolute inset-0 will-change-[mask-image]"
            style={{
              maskImage:
                "radial-gradient(circle at 50% 50%, #000 calc(var(--mask-r, 15vmax) - var(--mask-f, 7vmax)), transparent var(--mask-r, 15vmax))",
              WebkitMaskImage:
                "radial-gradient(circle at 50% 50%, #000 calc(var(--mask-r, 15vmax) - var(--mask-f, 7vmax)), transparent var(--mask-r, 15vmax))",
            }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_45%,rgba(217,65,30,0.45)_0%,rgba(22,20,19,0.9)_75%)]" />
            <Image
              src={imageSrc}
              alt={copy.imageAlt}
              fill
              sizes="100vw"
              quality={82}
              className="object-cover will-change-transform"
              style={{ transform: "scale(var(--img-scale, 1.14))" }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(22,20,19,0.52)_0%,rgba(22,20,19,0.22)_55%,rgba(22,20,19,0.62)_100%)]"
            />
          </div>

          {/* Centered headline emerging as aperture opens */}
          <div
            className="relative z-10 flex max-w-[820px] flex-col items-center gap-3.5 px-6 text-center will-change-[opacity,transform]"
            style={{
              opacity: "var(--copy-o, 0)",
              transform: "translate3d(0, var(--copy-y, 22px), 0)",
            }}
          >
            <span className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#F5CC65]">
              {copy.tag}
            </span>
            <h2 className="flex flex-wrap items-baseline justify-center gap-x-3 font-sans text-[clamp(2.5rem,7vw,5.25rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#FAF8F5] drop-shadow-[0_4px_24px_rgba(22,20,19,0.45)]">
              <span>{copy.titleSans}</span>
              <span className="font-serif text-[1.14em] font-normal italic text-[#F5CC65]">
                {copy.titleSerif}
              </span>
            </h2>
            <p className="max-w-[46ch] text-sm leading-relaxed text-[#E7E5E4] sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          {/* Bottom aperture scroll cue */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/92 px-3.5 py-1.5 font-mono text-[10.5px] font-medium tracking-[0.06em] text-[var(--ink-secondary)] shadow-[0_4px_16px_rgba(22,20,19,0.08)] backdrop-blur-sm will-change-[opacity]"
            style={{ opacity: "var(--cue-o, 1)" }}
          >
            <span>{copy.scrollCue}</span>
            <ArrowDown className="h-3 w-3 text-[var(--accent-crimson)]" />
          </div>
        </div>
      </div>

      {bottomSeam}
    </section>
  );
}
