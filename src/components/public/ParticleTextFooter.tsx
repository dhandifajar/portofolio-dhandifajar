"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const DynamicParticleText = dynamic(
  () => import("@/components/reactbits/ParticleText"),
  { ssr: false }
);

interface ParticleTextFooterProps {
  hint: string;
}

export function ParticleTextFooter({ hint }: ParticleTextFooterProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: "140px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden pt-2 pb-5">
      <div className="relative mx-auto flex h-[210px] w-full max-w-[1440px] items-center justify-center px-2 sm:h-[300px] sm:px-6 md:h-[360px] lg:h-[420px]">
        {/* Editorial rotating asterisk ornament */}
        <svg
          aria-hidden="true"
          viewBox="0 0 64 64"
          className="footer-asterisk-spin pointer-events-none absolute top-3 right-4 z-10 h-8 w-8 text-[#F27A5E]/85 sm:top-5 sm:right-10 sm:h-11 sm:w-11 lg:right-14 lg:h-12 lg:w-12"
          fill="currentColor"
        >
          <path d="M32 4c2.4 0 4 1.8 4 4.2v15.1l13.1-7.5c2.1-1.2 4.5-.5 5.7 1.6 1.2 2.1.5 4.5-1.6 5.7L40.1 30.6l13.1 7.6c2.1 1.2 2.8 3.6 1.6 5.7-1.2 2.1-3.6 2.8-5.7 1.6L36 38v15.8c0 2.4-1.6 4.2-4 4.2s-4-1.8-4-4.2V38l-13.1 7.5c-2.1 1.2-4.5.5-5.7-1.6-1.2-2.1-.5-4.5 1.6-5.7l13.1-7.6L10.8 23c-2.1-1.2-2.8-3.6-1.6-5.7 1.2-2.1 3.6-2.8 5.7-1.6L28 23.3V8.2C28 5.8 29.6 4 32 4Z" />
        </svg>

        {shouldMount ? (
          <DynamicParticleText
            text="DHANDI"
            color="#FAF8F5"
            highlightColor="#F25C38"
            highlightMode="motion"
            shape="circle"
            intro="gather"
            scatter={190}
            gatherDuration={1350}
            stagger={320}
            density={5}
            particleSize={3}
            pointerRepel={62}
            repelRadius={155}
            clickBurst={true}
            burstStrength={1.25}
            idleDrift={0.5}
            glow={true}
            fontSize="clamp(5.25rem, 23vw, 22rem)"
            fontWeight={800}
            fontFamily="inherit"
            className="h-full min-h-0 w-full cursor-pointer font-sans"
          />
        ) : (
          <span
            aria-hidden="true"
            className="select-none font-sans text-[clamp(5.25rem,22vw,21rem)] font-extrabold leading-none tracking-[-0.045em] text-[#FAF8F5]"
          >
            DHANDI
          </span>
        )}
      </div>
      <p className="mt-1 select-none text-center font-mono text-[10px] tracking-[0.08em] text-[#A8A29E]/75">
        {hint}
      </p>
    </div>
  );
}
