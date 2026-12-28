"use client";

import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { Mark, MarkerText } from "@/components/kokonutui/marker-text";
import type { Dictionary } from "@/data/i18n";
import { cn } from "@/lib/utils";

interface AboutMarkerStatementProps {
  tag: string;
  titleSans: string;
  titleSerif: string;
  bio: Dictionary["about"]["markerBio"];
  replayLabel: string;
}

export function AboutMarkerStatement({
  tag,
  titleSans,
  titleSerif,
  bio,
  replayLabel,
}: AboutMarkerStatementProps) {
  const [round, setRound] = useState(0);
  const [done, setDone] = useState(false);

  const handleReplay = () => {
    setDone(false);
    setRound((r) => r + 1);
  };

  return (
    <div className="flex flex-col gap-3">
      <span className="font-mono text-xs font-medium tracking-[0.06em] text-[var(--ink-muted)]">
        {tag}
      </span>

      <MarkerText
        key={round}
        show={round === 0 ? undefined : true}
        gap={130}
        onDrawn={() => setDone(true)}
        className="flex flex-col gap-5"
      >
        <h2 className="flex flex-wrap items-baseline gap-x-3 font-sans text-[2.25rem] sm:text-[2.6rem] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--ink-primary)]">
          <span>{titleSans}</span>
          <Mark type="highlight" color="#F2C94C">
            <span className="font-serif text-[1.16em] font-normal italic text-[var(--accent-crimson)]">
              {titleSerif}
            </span>
          </Mark>
        </h2>

        <p className="max-w-[60ch] text-[16px] sm:text-[17px] font-normal leading-[1.85] text-[var(--ink-secondary)]">
          {bio.prefix}
          <Mark type="underline" color="#D9411E">
            {bio.underline}
          </Mark>
          {bio.mid1}
          <Mark type="circle" color="#2563EB">
            {bio.circle}
          </Mark>
          {bio.mid2}
          <Mark type="box" color="#15803D">
            {bio.box}
          </Mark>
          {bio.mid3}
          <Mark type="strike" color="#A82414">
            {bio.strike}
          </Mark>
          {bio.suffix}
        </p>
      </MarkerText>

      <button
        type="button"
        disabled={!done}
        onClick={handleReplay}
        className={cn(
          "inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] font-medium tracking-[0.04em] text-[var(--ink-muted)] transition-[color,border-color,opacity] duration-200 hover:border-[var(--accent-crimson)]/40 hover:text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-crimson)]",
          done ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <RotateCcw className="size-3" />
        {replayLabel}
      </button>
    </div>
  );
}
