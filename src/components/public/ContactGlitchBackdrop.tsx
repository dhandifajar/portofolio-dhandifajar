"use client";

import dynamic from "next/dynamic";
import { useInViewport } from "@/hooks/useInViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const DynamicLetterGlitch = dynamic(
  () => import("@/components/reactbits/LetterGlitch"),
  { ssr: false }
);

export function ContactGlitchBackdrop() {
  const reducedMotion = useReducedMotion();
  const [containerRef, shouldMount] = useInViewport<HTMLDivElement>({
    rootMargin: "180px",
    once: true,
    disabled: reducedMotion,
  });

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
          dpr={1.5}
          className="h-full w-full"
        />
      )}
    </div>
  );
}
