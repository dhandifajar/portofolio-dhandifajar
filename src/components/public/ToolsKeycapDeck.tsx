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
  body: string;
  dish: string;
  skirtNear: string;
  skirtDeep: string;
  topHighlight: string;
  dishInnerShadow: string;
  ink: string;
  legend: string;
  glow: string;
}

const KEYCAP_THEMES: Record<
  "obsidian" | "cream" | "crimson" | "terracotta" | "gold",
  KeycapTheme
> = {
  obsidian: {
    body: "linear-gradient(145deg, #3A3430 0%, #24201E 45%, #161312 100%)",
    dish: "radial-gradient(ellipse at 70% 25%, #37322E 0%, #221F1D 60%, #191614 100%)",
    skirtNear: "#12100E",
    skirtDeep: "#070605",
    topHighlight: "rgba(255,255,255,0.22)",
    dishInnerShadow:
      "inset 2px -2px 4px rgba(0,0,0,0.52), inset -1px 1px 1.5px rgba(255,255,255,0.14)",
    ink: "#FAF8F5",
    legend: "rgba(250,248,245,0.52)",
    glow: "#F5CC65",
  },
  cream: {
    body: "linear-gradient(145deg, #FFFFFF 0%, #EFE9DF 50%, #D9D0C3 100%)",
    dish: "radial-gradient(ellipse at 70% 25%, #FFFFFF 0%, #F7F2EA 58%, #E7DED0 100%)",
    skirtNear: "#C5BAAB",
    skirtDeep: "#9C9181",
    topHighlight: "rgba(255,255,255,0.95)",
    dishInnerShadow:
      "inset 2px -2px 4px rgba(22,20,19,0.14), inset -1px 1px 2px rgba(255,255,255,0.95)",
    ink: "#161413",
    legend: "rgba(22,20,19,0.46)",
    glow: "#D9411E",
  },
  crimson: {
    body: "linear-gradient(145deg, #D9412A 0%, #A82414 48%, #7E190D 100%)",
    dish: "radial-gradient(ellipse at 70% 25%, #CE3A24 0%, #A82414 62%, #861B0E 100%)",
    skirtNear: "#6B150B",
    skirtDeep: "#440C06",
    topHighlight: "rgba(255,235,230,0.38)",
    dishInnerShadow:
      "inset 2px -2px 4px rgba(55,6,2,0.46), inset -1px 1px 1.5px rgba(255,220,210,0.28)",
    ink: "#FFFFFF",
    legend: "rgba(255,255,255,0.72)",
    glow: "#F5CC65",
  },
  terracotta: {
    body: "linear-gradient(145deg, #F26842 0%, #D9411E 48%, #AD2F12 100%)",
    dish: "radial-gradient(ellipse at 70% 25%, #F0623B 0%, #D9411E 62%, #B53214 100%)",
    skirtNear: "#8B240C",
    skirtDeep: "#591506",
    topHighlight: "rgba(255,240,234,0.38)",
    dishInnerShadow:
      "inset 2px -2px 4px rgba(70,12,2,0.42), inset -1px 1px 1.5px rgba(255,225,215,0.3)",
    ink: "#FFFFFF",
    legend: "rgba(255,255,255,0.72)",
    glow: "#F5CC65",
  },
  gold: {
    body: "linear-gradient(145deg, #FCE08B 0%, #E5B44A 50%, #C48F22 100%)",
    dish: "radial-gradient(ellipse at 70% 25%, #FBE08C 0%, #ECC055 58%, #CFA032 100%)",
    skirtNear: "#A57718",
    skirtDeep: "#74520D",
    topHighlight: "rgba(255,250,230,0.72)",
    dishInnerShadow:
      "inset 2px -2px 4px rgba(110,70,8,0.28), inset -1px 1px 2px rgba(255,252,235,0.68)",
    ink: "#161413",
    legend: "rgba(22,20,19,0.52)",
    glow: "#FFFFFF",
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
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[19px]">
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
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[19px]">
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
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[19px]">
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
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[19px]">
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
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[19px]">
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
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[19px]">
      <path
        d="M13.2 3.5 6.5 13h5l-.8 7.5L17.5 11h-5l.7-7.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  ),
  playwright: (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[19px]">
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
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[19px]">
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
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[19px]">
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

function keycapShadow(theme: KeycapTheme, pressed: boolean, active: boolean) {
  if (pressed) {
    const base = [
      `-0.8px 1px 0 ${theme.skirtNear}`,
      `-1.6px 2px 0 ${theme.skirtDeep}`,
      `-2px 3px 5px rgba(0,0,0,0.75)`,
    ];
    if (active) {
      base.push(`0 0 0 1.5px ${theme.glow}`, `0 0 12px ${theme.glow}66`);
    }
    return base.join(", ");
  }

  const layers = [
    `-1px 1.2px 0 ${theme.skirtNear}`,
    `-2px 2.4px 0 ${theme.skirtNear}`,
    `-3px 3.6px 0 ${theme.skirtNear}`,
    `-4px 4.8px 0 ${theme.skirtDeep}`,
    `-5px 6px 0 ${theme.skirtDeep}`,
    `-6px 7.2px 0 ${theme.skirtDeep}`,
    `-7.5px 9px 0 ${theme.skirtDeep}`,
    `-10px 12px 14px rgba(0,0,0,0.58)`,
  ];

  if (active) {
    layers.push(`0 0 0 1.5px ${theme.glow}CC`, `0 0 14px ${theme.glow}4D`);
  }

  return layers.join(", ");
}

const CHASSIS_SHADOW = [
  "-1px 1.4px 0 #1E1A18",
  "-2px 2.8px 0 #1B1816",
  "-3px 4.2px 0 #181513",
  "-4px 5.6px 0 #151210",
  "-5px 7px 0 #120F0E",
  "-6px 8.4px 0 #0F0D0C",
  "-7px 9.8px 0 #0C0A09",
  "-8px 11.2px 0 #0A0908",
  "-9px 12.6px 0 #080706",
  "-10px 14px 0 #070605",
  "-12px 17px 6px rgba(0,0,0,0.55)",
  "-18px 28px 38px rgba(22,20,19,0.44)",
].join(", ");

interface ToolsKeycapDeckProps {
  copy: Dictionary["coreStack"]["keycapDeck"];
}

export function ToolsKeycapDeck({ copy }: ToolsKeycapDeckProps) {
  const [activeId, setActiveId] = useState<KeyId>("docker");
  const [heldId, setHeldId] = useState<KeyId | null>(null);
  const [tappedId, setTappedId] = useState<KeyId | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const active = copy.keys.find((k) => k.id === activeId) ?? copy.keys[0];
  const anyPressed = heldId !== null || tappedId !== null;

  const pulseKey = (id: KeyId) => {
    setActiveId(id);
    setTappedId(id);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setTappedId((curr) => (curr === id ? null : curr));
    }, 160);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keyUpper = event.key.toUpperCase();
    const matched = copy.keys.find((k) => k.keyLabel === keyUpper);
    if (matched) {
      event.preventDefault();
      pulseKey(matched.id);
      return;
    }
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const idx = copy.keys.findIndex((k) => k.id === activeId);
      const delta = event.key === "ArrowRight" ? 1 : -1;
      const nextIdx = (idx + delta + copy.keys.length) % copy.keys.length;
      pulseKey(copy.keys[nextIdx].id);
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

      <div className="flex min-h-[225px] items-center justify-center py-6 sm:col-span-7 sm:min-h-[250px] sm:py-4">
        <div className="origin-center scale-[0.86] sm:scale-100">
          <div
            className="relative rounded-[22px] p-3.5 pt-4 sm:p-4 sm:pt-5"
            style={{
              background:
                "linear-gradient(148deg, #2E2A27 0%, #191614 48%, #0E0C0B 100%)",
              transform: "perspective(960px) rotateX(48deg) rotateZ(-25deg)",
              boxShadow: `${CHASSIS_SHADOW}, inset 1px 1px 0 rgba(255,255,255,0.18), inset -1px -1px 0 rgba(0,0,0,0.7)`,
            }}
          >
            {/* Machined USB-C rear port recess */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-[4px] left-7 h-[5px] w-11 rounded-b-[4px] border-x border-b border-white/10 bg-[#050404] shadow-[inset_0_1px_2px_rgba(0,0,0,0.9)]"
            />

            {/* Recessed status LED pinholes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[9px] right-5 flex items-center gap-2"
            >
              <span className="size-1.5 rounded-full bg-[#22C55E] shadow-[0_0_6px_rgba(34,197,94,0.85)]" />
              <span
                className={cn(
                  "size-1.5 rounded-full transition-all duration-150",
                  anyPressed
                    ? "bg-[#F5CC65] shadow-[0_0_8px_rgba(245,204,101,0.95)]"
                    : "bg-[#F5CC65]/35 shadow-none"
                )}
              />
            </div>

            {/* Subtle top-right brushed aluminum sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[22px] bg-[linear-gradient(135deg,rgba(255,255,255,0.07)_0%,transparent_38%)]"
            />

            {/* Recessed dark CNC switch well */}
            <div className="relative rounded-[14px] bg-[#090807] p-2 shadow-[inset_0_4px_12px_rgba(0,0,0,0.95),0_1px_0_rgba(255,255,255,0.08)] sm:p-2.5">
              <div className="grid grid-cols-5 gap-2 sm:gap-2.5">
                {copy.keys.map((item) => {
                  const finish = KEYCAP_THEMES[KEY_FINISH[item.id]];
                  const isActive = item.id === activeId;
                  const isPressed = item.id === heldId || item.id === tappedId;

                  return (
                    <div
                      key={item.id}
                      className="rounded-[11px] bg-[#040303] p-[1.5px] shadow-[inset_0_2px_4px_rgba(0,0,0,0.9)]"
                    >
                      <button
                        type="button"
                        aria-label={`${item.name} (${item.keyLabel})`}
                        aria-pressed={isActive}
                        onMouseEnter={() => setActiveId(item.id)}
                        onFocus={() => setActiveId(item.id)}
                        onPointerDown={() => {
                          setActiveId(item.id);
                          setHeldId(item.id);
                        }}
                        onPointerUp={() => setHeldId(null)}
                        onPointerLeave={() => setHeldId(null)}
                        onPointerCancel={() => setHeldId(null)}
                        onClick={() => pulseKey(item.id)}
                        style={{
                          background: finish.body,
                          color: finish.ink,
                          boxShadow: keycapShadow(finish, isPressed, isActive),
                          borderTop: `1px solid ${finish.topHighlight}`,
                          borderRight: `1px solid ${finish.topHighlight}`,
                          transform: isPressed
                            ? "translate3d(-5.5px, 6.5px, 0)"
                            : isActive
                              ? "translate3d(1px, -1.2px, 0)"
                              : "translate3d(0, 0, 0)",
                        }}
                        className={cn(
                          "relative flex size-[44px] cursor-pointer items-center justify-center rounded-[11px] transition-[transform,box-shadow] duration-100 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5CC65] sm:size-[52px]",
                          isActive && "z-10"
                        )}
                      >
                        {/* Sculpted concave PBT top dish */}
                        <span
                          aria-hidden="true"
                          style={{
                            background: finish.dish,
                            boxShadow: finish.dishInnerShadow,
                          }}
                          className="absolute inset-[4px] flex translate-x-[1.5px] -translate-y-[2px] items-center justify-center rounded-[7.5px] sm:inset-[5px]"
                        >
                          <span
                            className="absolute top-[3px] left-[4px] font-mono text-[7.5px] font-bold leading-none sm:text-[8px]"
                            style={{ color: finish.legend }}
                          >
                            {item.keyLabel}
                          </span>
                          <span className="translate-y-[2px]">
                            {KEY_ICONS[item.id]}
                          </span>
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
