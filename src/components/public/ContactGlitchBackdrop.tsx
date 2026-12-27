"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const DynamicLetterGlitch = dynamic(
  () => import("@/components/reactbits/LetterGlitch"),
  { ssr: false }
);

export function ContactGlitchBackdrop() {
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
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: "160px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]"
    >
      {shouldMount && (
        <DynamicLetterGlitch
          baseColor="#A8A29E"
          glitchColors={["#FAF8F5", "#F27A5E", "#D9411E", "#FF8A65"]}
          fontSize={14}
          spacing={0.55}
          density={0.92}
          baseOpacity={0.34}
          glitchAmount={0.62}
          speed={0.85}
          smooth={true}
          interactive={true}
          cursorRadius={165}
          clickEffect="tear"
          flow={0.45}
          edgeFade={0.08}
          centerFade={0.12}
          intro={true}
          lightMode={false}
          className="h-full w-full"
        />
      )}
    </div>
  );
}
