"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCw } from "lucide-react";
import LatticeLoader, {
  type LatticePatternName,
  type LatticeStatus,
} from "@/components/reactbits/LatticeLoader";
import type { Dictionary } from "@/data/i18n";
import { useInViewport } from "@/hooks/useInViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface AiAgentLatticeBarProps {
  copy: Dictionary["coreStack"]["aiLattice"];
}

const PHASE_PATTERNS: LatticePatternName[] = ["orbit", "ripple", "spiral"];

export function AiAgentLatticeBar({ copy }: AiAgentLatticeBarProps) {
  const reducedMotion = useReducedMotion();
  const [barRef, inView] = useInViewport<HTMLDivElement>({
    rootMargin: "80px 0px",
    threshold: 0.15,
    once: true,
  });

  const [phase, setPhase] = useState<number>(3);
  const [runSeed, setRunSeed] = useState(0);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    if (!inView && runSeed === 0) return undefined;
    if (reducedMotion && runSeed === 0) return undefined;

    clearTimers();

    const queue = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timersRef.current.push(id);
    };

    queue(() => setPhase(0), 40);
    queue(() => setPhase(1), 1150);
    queue(() => setPhase(2), 2300);
    queue(() => setPhase(3), 3450);

    return clearTimers;
  }, [inView, runSeed, reducedMotion]);

  const handleReplay = () => {
    clearTimers();
    setRunSeed((n) => n + 1);
  };

  const isWorking = inView && phase < 3 && !(reducedMotion && runSeed === 0);
  const status: LatticeStatus = isWorking ? "working" : "done";
  const pattern = PHASE_PATTERNS[Math.min(phase, PHASE_PATTERNS.length - 1)] ?? "orbit";
  const label = copy.phases[Math.min(phase, copy.phases.length - 1)] ?? copy.phases[0];

  return (
    <div
      ref={barRef}
      className="mt-1 flex items-center justify-between gap-3 rounded-xl border border-[#F5CC65]/22 bg-[#141110]/80 px-3.5 py-2.5"
    >
      <div className="min-w-0 overflow-hidden">
        <LatticeLoader
          status={status}
          label={label}
          doneLabel={copy.doneLabel}
          pattern={pattern}
          grid={3}
          shape="round"
          cellSize={6}
          gap={2}
          fontSize={13}
          step={85}
          idleOpacity={0.18}
          color="#F5CC65"
          doneColor="#22c55e"
          errorColor="#ef4444"
          glow
          glowColor="#F5CC65"
          showTimer
          elapsed={!inView && runSeed === 0 ? 0 : undefined}
        />
      </div>

      <button
        type="button"
        onClick={handleReplay}
        aria-label={copy.replay}
        className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-[#F5CC65]/22 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-[#E5D7B4] transition-colors hover:border-[#F5CC65]/55 hover:text-[#FAF8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5CC65]/60"
      >
        <RotateCw className="h-2.5 w-2.5" aria-hidden="true" />
        <span className="hidden sm:inline">{copy.replay}</span>
      </button>
    </div>
  );
}
