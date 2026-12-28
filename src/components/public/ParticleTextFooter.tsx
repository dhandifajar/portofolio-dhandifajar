"use client";

import dynamic from "next/dynamic";
import { useInViewport } from "@/hooks/useInViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const DynamicParticleText = dynamic(
  () => import("@/components/reactbits/ParticleText"),
  { ssr: false }
);

export function ParticleTextFooter() {
  const reducedMotion = useReducedMotion();
  const [containerRef, shouldMount] = useInViewport<HTMLDivElement>({
    rootMargin: "320px",
    once: true,
    disabled: reducedMotion,
  });

  return (
    <div
      ref={containerRef}
      className="relative flex h-[20vw] min-h-[92px] max-h-[300px] w-full items-center justify-center overflow-hidden pb-0"
    >
      <div className="relative h-[26vw] min-h-[120px] max-h-[390px] w-full translate-y-[14%]">
        {shouldMount ? (
          <DynamicParticleText
            text="DHANDI"
            fillRatio={0.92}
            color="#FAF8F5"
            highlightColor="#FF5A36"
            highlightMode="motion"
            shape="circle"
            intro="none"
            scatter={0}
            density={5}
            particleSize={1.45}
            pointerRepel={56}
            repelRadius={150}
            clickBurst={true}
            burstStrength={1.25}
            idleDrift={0.35}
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
              textLength="920"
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
