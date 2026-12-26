"use client";

import { useCallback, useEffect, useState } from "react";

const SESSION_KEY = "df_hello_preloader_seen";

interface HelloPreloaderProps {
  words: string[];
  skipHint: string;
}

export function HelloPreloader({ words, skipHint }: HelloPreloaderProps) {
  const [phase, setPhase] = useState<"checking" | "playing" | "exiting" | "done">(
    "checking"
  );
  const [wordIndex, setWordIndex] = useState(0);

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors in private contexts
    }
    setPhase((prev) => (prev === "done" || prev === "exiting" ? prev : "exiting"));
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    const startTimer = window.setTimeout(() => {
      if (prefersReduced || alreadySeen) {
        setPhase("done");
        return;
      }
      setPhase("playing");
    }, 0);

    if (prefersReduced || alreadySeen) {
      return () => window.clearTimeout(startTimer);
    }

    const stepTimers: number[] = [];
    const perWord = 420;
    words.forEach((_, idx) => {
      if (idx === 0) return;
      stepTimers.push(window.setTimeout(() => setWordIndex(idx), idx * perWord));
    });

    const exitTimer = window.setTimeout(() => {
      dismiss();
    }, 1520);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(startTimer);
      stepTimers.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(exitTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [dismiss, words]);

  useEffect(() => {
    if (phase !== "exiting") return;
    const doneTimer = window.setTimeout(() => setPhase("done"), 520);
    return () => window.clearTimeout(doneTimer);
  }, [phase]);

  if (phase === "checking" || phase === "done") {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-label="Intro greeting"
      onClick={dismiss}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#161413] px-6 py-10 text-[#FAF8F5] cursor-pointer select-none transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === "exiting" ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[720px] max-w-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(217,65,30,0.55) 0%, rgba(168,36,20,0.18) 45%, rgba(22,20,19,0) 75%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center gap-1 font-sans text-[15px] tracking-tight text-[#78716C]">
        <span className="font-bold">dhandi</span>
        <span className="font-medium text-[#57534E]">fajar</span>
        <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-[#D9411E]" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-4">
        <div className="flex flex-col items-center">
          <span
            key={words[wordIndex] ?? words[0]}
            className="hello-word-cycle font-script text-[108px] sm:text-[156px] leading-[0.88] text-[#FAF8F5]"
          >
            {words[wordIndex] ?? words[0]}
          </span>
          <svg
            width="256"
            height="22"
            viewBox="0 0 256 22"
            fill="none"
            className="mt-1 w-[190px] sm:w-[256px]"
            aria-hidden="true"
          >
            <path
              d="M 8 16 Q 118 2, 248 11"
              stroke="#D9411E"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="hello-flourish"
            />
          </svg>
        </div>

        <p className="font-mono text-[11px] sm:text-xs tracking-[0.14em] text-[#A8A29E]">
          hello &middot; halo &middot; bonjour &middot; こんにちは
        </p>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-3">
        <div className="h-[3px] w-32 overflow-hidden rounded-full bg-[#292524]">
          <div className="hello-progress-bar h-full w-full rounded-full bg-[#D9411E]" />
        </div>
        <p className="font-mono text-[11px] text-[#78716C]">{skipHint}</p>
      </div>
    </div>
  );
}
