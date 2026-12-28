interface CrossedMarqueeRibbonsProps {
  frontItems: string[];
  backItems: string[];
}

function AnimatedRibbonMascot({
  variant,
  delayIndex,
}: {
  variant: "terracotta" | "obsidian";
  delayIndex: number;
}) {
  const isTerracotta = variant === "terracotta";
  const bodyColor = isTerracotta ? "#D9411E" : "#161413";
  const eyeColor = isTerracotta ? "#FAF8F5" : "#F5CC65";
  const accentColor = isTerracotta ? "#F5CC65" : "#FAF8F5";
  const hopDelay = `${(delayIndex * 0.14).toFixed(2)}s`;
  const blinkDelay = `${(delayIndex * 0.55).toFixed(2)}s`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 32"
      className="ribbon-char-hop size-7 shrink-0 overflow-visible sm:size-8"
      style={{ animationDelay: hopDelay }}
      fill="none"
    >
      {/* Floating spark accent */}
      <g
        className="ribbon-char-wave"
        style={{ animationDelay: blinkDelay }}
      >
        <path
          d="M30.5 3.5v4M28.5 5.5h4"
          stroke={accentColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>

      {/* Cat head + ears echoing Dhandi's ASCII companion */}
      <path
        d="M8 13.5 9.8 6l5.4 4h5.6L26.2 6 28 13.5c1.1 1.4 1.6 3.2 1.6 5.2 0 5.4-4.2 8.8-11.6 8.8S6.4 24.1 6.4 18.7c0-2 .5-3.8 1.6-5.2Z"
        fill={bodyColor}
      />

      {/* Little paws */}
      <rect x="9.5" y="25.5" width="5" height="3.2" rx="1.6" fill={bodyColor} />
      <rect x="21.5" y="25.5" width="5" height="3.2" rx="1.6" fill={bodyColor} />

      {/* Blinking eyes */}
      <g
        className="ribbon-char-blink"
        style={{ animationDelay: blinkDelay }}
      >
        <circle cx="13.8" cy="17.8" r="2.1" fill={eyeColor} />
        <circle cx="22.2" cy="17.8" r="2.1" fill={eyeColor} />
      </g>

      {/* Minimal triangle smile */}
      <path
        d="M16.5 21.1h3l-1.5 2-1.5-2Z"
        fill={eyeColor}
      />
    </svg>
  );
}

function RibbonSequence({
  items,
  variant,
  ariaHidden = false,
}: {
  items: string[];
  variant: "terracotta" | "obsidian";
  ariaHidden?: boolean;
}) {
  return (
    <div
      className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
      aria-hidden={ariaHidden || undefined}
    >
      {items.map((label, idx) => (
        <span
          key={`${label}-${idx}`}
          className="inline-flex shrink-0 items-center gap-6 sm:gap-8"
        >
          <span className="whitespace-nowrap font-sans text-sm font-extrabold uppercase tracking-[0.06em] text-[#FAF8F5] sm:text-base md:text-lg">
            {label}
          </span>
          <AnimatedRibbonMascot variant={variant} delayIndex={idx} />
        </span>
      ))}
    </div>
  );
}

export function CrossedMarqueeRibbons({
  frontItems,
  backItems,
}: CrossedMarqueeRibbonsProps) {
  return (
    <div className="relative w-full overflow-hidden py-10 select-none sm:py-12">
      {/* Split horizon backgrounds bridging Hero (Cream) -> Core Stack (Obsidian) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[var(--bg-canvas)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[#161413]"
      />

      <div className="relative z-10 flex flex-col">
        {/* Back Ribbon: Crimson/Terracotta leaning down-right */}
        <div className="ribbon-band relative -mx-[6vw] w-[112vw] rotate-[2.4deg] overflow-hidden bg-gradient-to-r from-[#A82414] via-[#D9411E] to-[#A82414] py-2.5 shadow-[0_10px_28px_rgba(168,36,20,0.3)] sm:py-3">
          <div className="ribbon-track ribbon-track-right flex w-max items-center">
            <RibbonSequence items={backItems} variant="obsidian" />
            <RibbonSequence
              items={backItems}
              variant="obsidian"
              ariaHidden={true}
            />
          </div>
        </div>

        {/* Front Ribbon: Deep Obsidian overlapping cleanly up-right */}
        <div className="ribbon-band relative z-10 -mx-[6vw] -mt-11 w-[112vw] -rotate-[2.1deg] overflow-hidden border-y border-white/12 bg-[#161413] py-3 shadow-[0_16px_36px_rgba(0,0,0,0.45)] sm:-mt-12 sm:py-3.5">
          <div className="ribbon-track ribbon-track-left flex w-max items-center">
            <RibbonSequence items={frontItems} variant="terracotta" />
            <RibbonSequence
              items={frontItems}
              variant="terracotta"
              ariaHidden={true}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
