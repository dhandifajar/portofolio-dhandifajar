"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCw } from "lucide-react";
import CallChip, { type CallChipStatus } from "@/components/reactbits/CallChip";
import type { Dictionary } from "@/data/i18n";
import { useInViewport } from "@/hooks/useInViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface BackendCallChipsProps {
  copy: Dictionary["coreStack"]["backendCalls"];
}

type ChipStatuses = {
  auth: CallChipStatus;
  cache: CallChipStatus;
  zod: CallChipStatus;
};

const INITIAL_IDLE: ChipStatuses = {
  auth: "idle",
  cache: "idle",
  zod: "idle",
};

const REDUCED_STEADY: ChipStatuses = {
  auth: "done",
  cache: "error",
  zod: "done",
};

export function BackendCallChips({ copy }: BackendCallChipsProps) {
  const reducedMotion = useReducedMotion();
  const [trayRef, inView] = useInViewport<HTMLDivElement>({
    rootMargin: "80px 0px",
    threshold: 0.15,
    once: true,
  });

  const [statuses, setStatuses] = useState<ChipStatuses>(() =>
    reducedMotion ? REDUCED_STEADY : INITIAL_IDLE
  );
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

    queue(() => setStatuses({ auth: "running", cache: "idle", zod: "idle" }), 40);
    queue(() => setStatuses({ auth: "done", cache: "running", zod: "idle" }), 900);
    queue(() => setStatuses({ auth: "done", cache: "error", zod: "running" }), 1850);
    queue(
      () =>
        setStatuses((prev) => ({
          ...prev,
          zod: "done",
        })),
      2750
    );

    return clearTimers;
  }, [inView, runSeed, reducedMotion]);

  const handleRetryCache = () => {
    clearTimers();
    setStatuses((prev) => ({ ...prev, cache: "running" }));
    const id = window.setTimeout(() => {
      setStatuses((prev) => ({ ...prev, cache: "done" }));
    }, 550);
    timersRef.current.push(id);
  };

  const handleReplay = () => {
    clearTimers();
    setStatuses(INITIAL_IDLE);
    setRunSeed((n) => n + 1);
  };

  const hasError = statuses.cache === "error";

  return (
    <div
      ref={trayRef}
      className="flex flex-col gap-2.5 rounded-2xl border border-white/10 bg-[#141210]/90 p-3.5"
    >
      <div className="flex items-center justify-between gap-2 px-0.5">
        <span className="font-mono text-[10px] font-medium tracking-[0.07em] text-[#A8A29E]">
          {copy.tag}
        </span>
        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-[#D6D3D1] transition-colors hover:border-[#F27A5E]/60 hover:text-[#FAF8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27A5E]/60"
        >
          <RotateCw className="h-2.5 w-2.5" aria-hidden="true" />
          <span>{copy.replay}</span>
        </button>
      </div>

      <div className="flex flex-col gap-2">
        <CallChip
          icon="terminal"
          name="POST"
          argument="/api/auth/jwt"
          status={statuses.auth}
          expectedMs={900}
          size={32}
          radius={9}
          color="#FAF8F5"
          surfaceColor="#1E1B18"
          progressColor="#F27A5E"
          progressOpacity={0.14}
          doneColor="#22c55e"
          errorColor="#ef4444"
          className="backend-call-chip font-mono"
        />
        <CallChip
          icon="search"
          name="REDIS"
          argument="cache:get session"
          status={statuses.cache}
          expectedMs={1150}
          size={32}
          radius={9}
          color="#FAF8F5"
          surfaceColor="#1E1B18"
          progressColor="#F5CC65"
          progressOpacity={0.14}
          doneColor="#22c55e"
          errorColor="#ef4444"
          onRetry={handleRetryCache}
          className="backend-call-chip font-mono"
        />
        <CallChip
          icon="edit"
          name="ZOD"
          argument="schema.parse(body)"
          status={statuses.zod}
          expectedMs={1050}
          size={32}
          radius={9}
          color="#FAF8F5"
          surfaceColor="#1E1B18"
          progressColor="#F27A5E"
          progressOpacity={0.14}
          doneColor="#22c55e"
          errorColor="#ef4444"
          className="backend-call-chip font-mono"
        />
      </div>

      <p
        className={`px-0.5 font-mono text-[10px] leading-snug transition-colors ${
          hasError ? "text-[#FCA5A5]" : "text-[#86EFAC]"
        }`}
      >
        {hasError ? copy.hintRetry : statuses.zod === "done" ? copy.hintAllGood : copy.hintRunning}
      </p>
    </div>
  );
}
