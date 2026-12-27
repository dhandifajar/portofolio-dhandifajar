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
      {/* Subtle rotating editorial asterisk above the edge-to-edge wordmark */}
      <div className="mx-auto flex w-full max-w-[1200px] justify-end px-5 pb-1 sm:px-8">
        <svg
          aria-hidden="true"
          viewBox="0 0 64 64"
          className="footer-asterisk-spin h-8 w-8 text-[#F27A5E]/85 sm:h-10 sm:w-10"
          fill="currentColor"
        >
          <path d="M32 4c2.4 0 4 1.8 4 4.2v15.1l13.1-7.5c2.1-1.2 4.5-.5 5.7 1.6 1.2 2.1.5 4.5-1.6 5.7L40.1 30.6l13.1 7.6c2.1 1.2 2.8 3.6 1.6 5.7-1.2 2.1-3.6 2.8-5.7 1.6L36 38v15.8c0 2.4-1.6 4.2-4 4.2s-4-1.8-4-4.2V38l-13.1 7.5c-2.1 1.2-4.5.5-5.7-1.6-1.2-2.1-.5-4.5 1.6-5.7l13.1-7.6L10.8 23c-2.1-1.2-2.8-3.6-1.6-5.7 1.2-2.1 3.6-2.8 5.7-1.6L28 23.3V8.2C28 5.8 29.6 4 32 4Z" />
        </svg>
      </div>

      {/* Full-bleed edge-to-edge Vortex ParticleText stage */}
      <div className="relative flex h-[29vw] min-h-[135px] max-h-[460px] w-full items-center justify-center overflow-hidden px-0">
        {shouldMount ? (
          <DynamicParticleText
            text="DHANDI"
            fillRatio={0.992}
            color="#FAF8F5"
            highlightColor="#FF5A36"
            highlightMode="motion"
            shape="circle"
            intro="spiral"
            scatter={240}
            gatherDuration={1650}
            stagger={380}
            density={4}
            particleSize={1.45}
            pointerRepel={56}
            repelRadius={150}
            clickBurst={true}
            burstStrength={1.25}
            idleDrift={0.55}
            glow={true}
            fontSize="clamp(6rem, 26vw, 30rem)"
            fontWeight={800}
            fontFamily="inherit"
            className="h-full min-h-0 w-full cursor-pointer font-sans"
          />
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 230"
            preserveAspectRatio="xMidYMid meet"
            className="h-full w-full select-none fill-[#FAF8F5]"
          >
            <text
              x="500"
              y="188"
              textAnchor="middle"
              textLength="992"
              lengthAdjust="spacingAndGlyphs"
              className="font-sans text-[230px] font-extrabold tracking-[-0.045em]"
            >
              DHANDI
            </text>
          </svg>
        )}
      </div>

      <p className="mt-2 select-none text-center font-mono text-[10px] tracking-[0.08em] text-[#A8A29E]/75">
        {hint}
      </p>
    </div>
  );
}
