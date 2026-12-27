"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const DynamicParticleText = dynamic(
  () => import("@/components/reactbits/ParticleText"),
  { ssr: false }
);

export function ParticleTextFooter() {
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
    <div ref={containerRef} className="relative w-full overflow-hidden pb-1 sm:pb-2">
      <div className="relative flex h-[27vw] min-h-[120px] max-h-[430px] w-full items-center justify-center overflow-hidden px-0">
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
    </div>
  );
}
