"use client";

import {
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import type { Dictionary } from "@/data/i18n";
import { cn } from "@/lib/utils";

type KeyId = Dictionary["coreStack"]["keycapDeck"]["keys"][number]["id"];

interface KeycapTheme {
  top: string;
  skirt: string;
  rim: string;
  ink: string;
  legend: string;
}

const KEYCAP_THEMES: Record<
  "obsidian" | "cream" | "crimson" | "terracotta" | "gold",
  KeycapTheme
> = {
  obsidian: {
    top: "linear-gradient(155deg, #2D2825 0%, #1C1917 100%)",
    skirt: "#0A0908",
    rim: "rgba(255,255,255,0.14)",
    ink: "#FAF8F5",
    legend: "rgba(250,248,245,0.5)",
  },
  cream: {
    top: "linear-gradient(155deg, #FFFFFF 0%, #F4EFE7 100%)",
    skirt: "#C4B9A9",
    rim: "rgba(255,255,255,0.9)",
    ink: "#161413",
    legend: "rgba(22,20,19,0.45)",
  },
  crimson: {
    top: "linear-gradient(155deg, #C7321E 0%, #991E10 100%)",
    skirt: "#5E1209",
    rim: "rgba(255,255,255,0.28)",
    ink: "#FFFFFF",
    legend: "rgba(255,255,255,0.68)",
  },
  terracotta: {
    top: "linear-gradient(155deg, #E85934 0%, #C73614 100%)",
    skirt: "#7E210B",
    rim: "rgba(255,255,255,0.28)",
    ink: "#FFFFFF",
    legend: "rgba(255,255,255,0.68)",
  },
  gold: {
    top: "linear-gradient(155deg, #F5CC65 0%, #DEA632 100%)",
    skirt: "#9C6F16",
    rim: "rgba(255,255,255,0.45)",
    ink: "#161413",
    legend: "rgba(22,20,19,0.5)",
  },
};

const KEY_FINISH: Record<KeyId, keyof typeof KEYCAP_THEMES> = {
  git: "crimson",
  docker: "obsidian",
  actions: "cream",
  vercel: "obsidian",
  linux: "gold",
  postman: "cream",
  vitest: "obsidian",
  playwright: "terracotta",
  figma: "cream",
  sentry: "obsidian",
};

const KEY_ICONS: Record<KeyId, ReactNode> = {
  git: (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[18px]">
      <circle cx="7" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="7" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="17" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.9" />
      <path
        d="M7 8.2v7.6M17 12.2c0 3-4.5 3.6-10 3.6"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  ),
  docker: (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[18px]">
      <path
        d="M3 13.5h15.5c1 0 1.8-.5 2.4-1.3-.7-.7-1.9-.9-2.9-.5-.2-.9-.9-1.7-1.7-2.1-.6.9-.7 2-.2 2.9H3v1Zm0 0c.3 3.4 2.7 5.5 7 5.5 4.6 0 7.9-2.2 9.2-5.6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 10.5h2.3v2.3H6.5zm2.9 0h2.3v2.3H9.4zm2.9 0h2.3v2.3h-2.3zm-2.9-3h2.3v2.3H9.4z"
        fill="currentColor"
      />
    </svg>
  ),
  actions: (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[18px]">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10.2 8.8 15.6 12l-5.4 3.2V8.8Z" fill="currentColor" />
    </svg>
  ),
  vercel: (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[17px]">
      <path d="M12 4.5 21 19.5H3L12 4.5Z" fill="currentColor" />
    </svg>
  ),
  linux: (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[18px]">
      <path
        d="M4 7.5h16v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="m8 11.2 2.6 2-2.6 2m4.5.2h3.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  postman: (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[18px]">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M8.5 14.5 15.5 8m0 0-1 4.5m1-4.5-4.5 1"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  vitest: (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[18px]">
      <path
        d="M13.2 3.5 6.5 13h5l-.8 7.5L17.5 11h-5l.7-7.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  ),
  playwright: (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[18px]">
      <path
        d="M4.5 7.5c2.2-1.5 5-2 7.5-2s5.3.5 7.5 2c0 5.8-2.6 10.5-7.5 12-4.9-1.5-7.5-6.2-7.5-12Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 11.2h.01M14.8 11.2h.01M9.2 14.8c1 .9 4.6.9 5.6 0"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  ),
  figma: (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[18px]">
      <rect x="7" y="3.5" width="5" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
      <rect x="12" y="3.5" width="5" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
      <rect x="7" y="8.5" width="5" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="14.5" cy="11" r="2.5" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M9.5 13.5a2.5 2.5 0 1 0 2.5 2.5v-2.5H9.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  ),
  sentry: (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[18px]">
      <path
        d="M12 4.5 20 18.5h-4.5c0-3.2-1.8-6-4.5-7.3M12 4.5l-2.6 4.6A11.3 11.3 0 0 1 13 18.5H9.8a8.2 8.2 0 0 0-2.5-6M4 18.5l2.3-4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

function extrusionShadow(skirt: string, pressed: boolean, active: boolean) {
  if (pressed) {
    return active
      ? `-1px 1px 0 ${skirt}, -2px 2px 0 ${skirt}, 0 0 0 2px #D9411E`
      : `-1px 1px 0 ${skirt}, -2px 2px 0 ${skirt}`;
  }
  const layers = [
    `-1px 1px 0 ${skirt}`,
    `-2px 2px 0 ${skirt}`,
    `-3px 3px 0 ${skirt}`,
    `-4px 4px 0 ${skirt}`,
    `-5px 5px 0 ${skirt}`,
    `-7px 9px 12px rgba(0,0,0,0.42)`,
  ];
  if (active) {
    layers.push("0 0 0 2px #F5CC65");
  }
  return layers.join(", ");
}

interface ToolsKeycapDeckProps {
  copy: Dictionary["coreStack"]["keycapDeck"];
}

export function ToolsKeycapDeck({ copy }: ToolsKeycapDeckProps) {
  const [activeId, setActiveId] = useState<KeyId>("docker");
  const [pressedId, setPressedId] = useState<KeyId | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const active =
    copy.keys.find((k) => k.id === activeId) ?? copy.keys[0];

  const triggerPress = (id: KeyId) => {
    setActiveId(id);
    setPressedId(id);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setPressedId((curr) => (curr === id ? null : curr));
    }, 150);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keyUpper = event.key.toUpperCase();
    const matched = copy.keys.find((k) => k.keyLabel === keyUpper);
    if (matched) {
      event.preventDefault();
      triggerPress(matched.id);
      return;
    }
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const idx = copy.keys.findIndex((k) => k.id === activeId);
      const delta = event.key === "ArrowRight" ? 1 : -1;
      const nextIdx = (idx + delta + copy.keys.length) % copy.keys.length;
      triggerPress(copy.keys[nextIdx].id);
    }
  };

  return (
    <div
      className="grid grid-cols-1 items-center gap-6 pt-1 sm:grid-cols-12 sm:gap-4"
      onKeyDown={handleKeyDown}
    >
      <div className="flex flex-col gap-2.5 sm:col-span-5">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.06em]">
          <span className="rounded border border-[#C8BEB0] bg-[#FAF8F5] px-1.5 py-0.5 text-[#161413]">
            [ {copy.keyBadgePrefix} · {active.keyLabel} ]
          </span>
          <span className="text-[var(--accent-crimson)]">
            {active.category}
          </span>
        </div>

        <h4
          key={active.id}
          className="text-xl font-bold tracking-[-0.025em] text-[#161413] sm:text-[1.35rem]"
        >
          {active.name}
        </h4>

        <p className="min-h-[3.2rem] text-[13px] leading-relaxed text-[#57534E]">
          {active.note}
        </p>

        <span className="pt-0.5 font-mono text-[10px] tracking-[0.05em] text-[#78716C]">
          {copy.hint}
        </span>
      </div>

      <div className="flex items-center justify-center py-5 sm:col-span-7 sm:py-3">
        <div
          className="relative rounded-[18px] border border-white/10 bg-[#161413] p-3 sm:p-3.5 transition-transform duration-300"
          style={{
            transform: "perspective(880px) rotateX(40deg) rotateZ(-20deg)",
            boxShadow:
              "-4px 6px 0 #0B0A09, -8px 12px 0 #070606, -14px 24px 32px rgba(22,20,19,0.34)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 right-5 h-1 w-10 rounded-full bg-[#2E2926]"
          />
          <div className="grid grid-cols-5 gap-2 sm:gap-2.5">
            {copy.keys.map((item) => {
              const finish = KEYCAP_THEMES[KEY_FINISH[item.id]];
              const isActive = item.id === activeId;
              const isPressed = item.id === pressedId;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`${item.name} (${item.keyLabel})`}
                  aria-pressed={isActive}
                  onMouseEnter={() => setActiveId(item.id)}
                  onFocus={() => setActiveId(item.id)}
                  onClick={() => triggerPress(item.id)}
                  style={{
                    background: finish.top,
                    color: finish.ink,
                    boxShadow: extrusionShadow(finish.skirt, isPressed, isActive),
                    borderTop: `1px solid ${finish.rim}`,
                    transform: isPressed
                      ? "translate(-3px, 3px)"
                      : isActive
                        ? "translate(1px, -1px)"
                        : "translate(0, 0)",
                  }}
                  className={cn(
                    "relative flex size-10 cursor-pointer items-center justify-center rounded-[10px] transition-[transform,box-shadow] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5CC65] sm:size-12",
                    isActive && "z-10"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-1 left-1.5 font-mono text-[8px] font-bold leading-none"
                    style={{ color: finish.legend }}
                  >
                    {item.keyLabel}
                  </span>
                  <span className="translate-y-[2px]">
                    {KEY_ICONS[item.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
