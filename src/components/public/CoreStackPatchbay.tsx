"use client";

import {
  Database,
  Layout,
  Rocket,
  RotateCcw,
  Server,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";
import PatchCable, {
  type Patches,
  type PatchSource,
  type PatchTarget,
} from "@/components/kokonutui/patch-cable";
import type { Dictionary } from "@/data/i18n";
import { cn } from "@/lib/utils";

interface CoreStackPatchbayProps {
  copy: Dictionary["coreStack"]["patchbay"];
}

const DEFAULT_WIRING: Patches = {
  frontend: "ux",
  backend: "scale",
  database: "security",
};

const SOURCE_VISUALS = {
  frontend: { color: "#F5CC65", icon: <Layout className="text-[#F5CC65]" /> },
  backend: { color: "#D9411E", icon: <Server className="text-[#F27A5E]" /> },
  database: { color: "#22C55E", icon: <Database className="text-[#4ADE80]" /> },
} as const;

const TARGET_VISUALS = {
  ux: { icon: <Zap className="text-[#F5CC65]" /> },
  security: { icon: <ShieldCheck className="text-[#4ADE80]" /> },
  scale: { icon: <Rocket className="text-[#F27A5E]" /> },
} as const;

function sameWiring(a: Patches, b: Patches) {
  const keys = Object.keys(b);
  if (Object.keys(a).length !== keys.length) {
    return false;
  }
  return keys.every((key) => a[key] === b[key]);
}

export function CoreStackPatchbay({ copy }: CoreStackPatchbayProps) {
  const [patches, setPatches] = useState<Patches>(DEFAULT_WIRING);
  const [boardKey, setBoardKey] = useState(0);

  const sources = useMemo<PatchSource[]>(
    () =>
      copy.sources.map((src) => ({
        id: src.id,
        name: src.name,
        detail: src.detail,
        color: SOURCE_VISUALS[src.id].color,
        icon: SOURCE_VISUALS[src.id].icon,
      })),
    [copy.sources]
  );

  const targets = useMemo<PatchTarget[]>(
    () =>
      copy.targets.map((tgt) => ({
        id: tgt.id,
        name: tgt.name,
        detail: tgt.detail,
        icon: TARGET_VISUALS[tgt.id].icon,
      })),
    [copy.targets]
  );

  const activeCount = Object.values(patches).filter(Boolean).length;
  const isModified = !sameWiring(patches, DEFAULT_WIRING);

  const handleReset = () => {
    setPatches(DEFAULT_WIRING);
    setBoardKey((k) => k + 1);
  };

  return (
    <div className="rounded-[24px] border border-white/10 bg-[#1B1816]/85 p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-col gap-5 lg:col-span-5">
          <div className="flex flex-col gap-2.5">
            <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#F27A5E]">
              {copy.tag}
            </span>
            <h3 className="flex flex-wrap items-baseline gap-x-2.5 font-sans text-[1.75rem] sm:text-[2rem] font-bold leading-[1.1] tracking-[-0.025em] text-[#FAF8F5]">
              <span>{copy.titleSans}</span>
              <span className="font-serif text-[1.16em] font-normal italic text-[#F5CC65]">
                {copy.titleSerif}
              </span>
            </h3>
            <p className="text-sm leading-relaxed text-[#A8A29E]">
              {copy.hint}
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#141210] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-2.5">
              <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-[#A8A29E]">
                {copy.routesLabel}
              </span>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] text-[#FAF8F5]">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-1.5 rounded-full",
                      activeCount > 0 ? "bg-[#22C55E]" : "bg-[#78716C]"
                    )}
                  />
                  {activeCount}/{copy.sources.length} {copy.liveCountSuffix}
                </span>
                {isModified ? (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#F5CC65] transition-colors hover:border-[#F5CC65]/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5CC65]"
                  >
                    <RotateCcw className="size-2.5" />
                    {copy.resetLabel}
                  </button>
                ) : null}
              </div>
            </div>

            <ul className="flex flex-col gap-2.5" role="list">
              {copy.sources.map((src) => {
                const targetId = patches[src.id];
                const target = copy.targets.find((t) => t.id === targetId);
                const color = SOURCE_VISUALS[src.id].color;
                const insight = targetId
                  ? copy.insights[`${src.id}:${targetId}`]
                  : null;

                return (
                  <li
                    key={src.id}
                    className="flex items-start gap-2.5 rounded-xl border border-white/6 bg-white/[0.025] px-3 py-2.5"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 size-2 shrink-0 rounded-full transition-opacity"
                      style={{
                        backgroundColor: target ? color : "#57534E",
                        boxShadow: target ? `0 0 8px ${color}99` : "none",
                      }}
                    />
                    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-mono text-[11px]">
                        <span className="font-semibold text-[#FAF8F5]">
                          {src.name}
                        </span>
                        <span className="text-[#78716C]">→</span>
                        <span
                          className={cn(
                            "font-medium",
                            target ? "text-[#FAF8F5]" : "text-[#78716C] italic"
                          )}
                        >
                          {target ? target.name : copy.disconnected}
                        </span>
                      </div>
                      <p className="text-xs leading-snug text-[#A8A29E]">
                        {insight ?? copy.idleTargetDetail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <PatchCable
            key={boardKey}
            tone="obsidian"
            sources={sources}
            targets={targets}
            defaultValue={DEFAULT_WIRING}
            onChange={setPatches}
            className="max-w-none"
          />
        </div>
      </div>
    </div>
  );
}
