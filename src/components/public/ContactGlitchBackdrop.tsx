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
          baseColor="#57534E"
          glitchColors={["#A82414", "#D9411E", "#F27A5E"]}
          fontSize={13}
          spacing={0.65}
          density={0.85}
          baseOpacity={0.14}
          glitchAmount={0.35}
          speed={0.55}
          smooth={true}
          interactive={true}
          cursorRadius={150}
          clickEffect="tear"
          flow={0.45}
          edgeFade={0.14}
          centerFade={0.28}
          intro={true}
          lightMode={false}
          className="h-full w-full"
        />
      )}
    </div>
  );
}
