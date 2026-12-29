import type { ReactNode } from "react";
import type { Dictionary } from "@/data/i18n";

interface StackLogoItem {
  name: string;
  icon: ReactNode;
}

const ROW_TOP: StackLogoItem[] = [
  {
    name: "TypeScript",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0">
        <rect width="22" height="22" x="1" y="1" rx="4" fill="#2563EB" />
        <path
          fill="#FFFFFF"
          d="M11.6 10.6H9.4v7.6H7.6v-7.6H5.4V9h6.2v1.6Zm5.9 2.9c-.4-.3-1-.5-1.7-.7-.9-.3-1.3-.5-1.3-1 0-.4.4-.7 1.1-.7.7 0 1.2.2 1.6.6l1-1.3c-.6-.5-1.4-.9-2.5-.9-1.7 0-2.9 1-2.9 2.4 0 1.3.9 2 2.4 2.4 1 .3 1.4.5 1.4 1s-.5.8-1.3.8c-.8 0-1.5-.3-2.1-.9l-1 1.3c.7.7 1.7 1.2 3 1.2 1.9 0 3.2-1 3.2-2.5 0-.8-.3-1.4-.9-1.7Z"
        />
      </svg>
    ),
  },
  {
    name: "React",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="size-4 shrink-0"
      >
        <circle cx="12" cy="12" r="2.1" fill="#0EA5E9" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="#0EA5E9"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="#0EA5E9"
          strokeWidth="1.5"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="#0EA5E9"
          strokeWidth="1.5"
          transform="rotate(120 12 12)"
        />
      </svg>
    ),
  },
  {
    name: "Next.js",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0">
        <circle cx="12" cy="12" r="10.5" fill="#161413" />
        <path
          d="M8.5 16.5V8l8.6 10.6"
          stroke="#FAF8F5"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M15.5 8v4.8"
          stroke="#FAF8F5"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Flutter (Dart)",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0">
        <path fill="#45D1FD" d="M14.3 2 4.5 11.8l3 3L20.3 2h-6Z" />
        <path
          fill="#45D1FD"
          d="M14.3 10.9 9 16.2l3 3 2.3-2.3 6-6h-6Z"
        />
        <path fill="#02569B" d="M12 19.2 14.3 21.5h6l-5.3-5.3-3 3Z" />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0">
        <path
          fill="#0EA5E9"
          d="M12 6.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.65 14.47 6.5 12 6.5ZM7 12.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.65 9.47 12.5 7 12.5Z"
        />
      </svg>
    ),
  },
  {
    name: "HTML5 / CSS3",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0">
        <path
          fill="#D9411E"
          d="M4 3h16l-1.5 15.2L12 20.5l-6.5-2.3L4 3Z"
        />
        <path
          fill="#FAF8F5"
          d="M12 16.9l3.7-1.2.4-4.2H9.6l-.2-2h7l.2-2H7.2l.6 6h6.1l-.2 2.1-1.7.5-1.7-.5-.1-1.1H8.2l.2 2.4L12 16.9Z"
        />
      </svg>
    ),
  },
];

const ROW_BOTTOM: StackLogoItem[] = [
  {
    name: "Zustand / Redux",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="size-4 shrink-0"
      >
        <circle cx="12" cy="12" r="9.5" stroke="#A82414" strokeWidth="1.8" />
        <circle cx="12" cy="7.5" r="1.8" fill="#A82414" />
        <circle cx="8" cy="15" r="1.8" fill="#A82414" />
        <circle cx="16" cy="15" r="1.8" fill="#A82414" />
        <path
          d="M12 9.3 8.8 13.5m3.2-4.2 3.2 4.2M9.8 15h4.4"
          stroke="#A82414"
          strokeWidth="1.3"
        />
      </svg>
    ),
  },
  {
    name: "TanStack Query",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="size-4 shrink-0"
      >
        <path
          d="M5 12a7 7 0 0 1 12-4.9L19 9"
          stroke="#D9411E"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M19 12a7 7 0 0 1-12 4.9L5 15"
          stroke="#161413"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M19 5.5V9h-3.5M5 18.5V15h3.5"
          stroke="#D9411E"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "Shadcn / Radix",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0">
        <rect width="20" height="20" x="2" y="2" rx="5" fill="#161413" />
        <path
          d="m16.5 8-8.5 8.5M17 12.5 12.5 17"
          stroke="#FAF8F5"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Web Vitals",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="size-4 shrink-0"
      >
        <path
          d="M4.5 16.5a8.5 8.5 0 1 1 15 0"
          stroke="#15803D"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M12 14.5 16 9"
          stroke="#161413"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="12" cy="14.5" r="1.8" fill="#15803D" />
      </svg>
    ),
  },
  {
    name: "Accessible UI",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="size-4 shrink-0"
      >
        <circle cx="12" cy="5.5" r="2" fill="#2563EB" />
        <path
          d="M5.5 9.5h13M12 9.5v4.5m0 0-3 6m3-6 3 6"
          stroke="#2563EB"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

function LogoPill({ item }: { item: StackLogoItem }) {
  return (
    <div className="flex shrink-0 items-center gap-2.5 rounded-xl border border-[#E6E0D8] bg-white px-3.5 py-2 shadow-[0_1px_2px_rgba(22,20,19,0.04)] transition-colors hover:border-[#A82414]/45">
      {item.icon}
      <span className="whitespace-nowrap font-mono text-[12px] font-semibold text-[#161413]">
        {item.name}
      </span>
    </div>
  );
}

function MarqueeRow({
  items,
  direction,
}: {
  items: StackLogoItem[];
  direction: "left" | "right";
}) {
  return (
    <div className="stack-marquee-row relative overflow-hidden py-1">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#F3EFEA] to-transparent sm:w-14"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#F3EFEA] to-transparent sm:w-14"
      />
      <div
        className={
          direction === "left"
            ? "stack-marquee-track stack-marquee-track-left flex w-max gap-2.5"
            : "stack-marquee-track stack-marquee-track-right flex w-max gap-2.5"
        }
      >
        <div className="flex shrink-0 gap-2.5 pr-0.5">
          {items.map((item) => (
            <LogoPill key={item.name} item={item} />
          ))}
        </div>
        <div className="flex shrink-0 gap-2.5 pr-0.5" aria-hidden="true">
          {items.map((item) => (
            <LogoPill key={`dup-${item.name}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

interface FrontendLogoLoopProps {
  copy: Dictionary["coreStack"]["frontendShowcase"];
}

export function FrontendLogoLoop({ copy }: FrontendLogoLoopProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[#E6E0D8] bg-[#F3EFEA]/85 p-3.5 sm:p-4">
      <div className="flex items-center justify-between gap-2 px-0.5">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1" aria-hidden="true">
            <span className="size-2 rounded-full bg-[#D9411E]" />
            <span className="size-2 rounded-full bg-[#E5B44A]" />
            <span className="size-2 rounded-full bg-[#CFC6B8]" />
          </span>
          <span className="font-mono text-[10px] font-medium tracking-[0.04em] text-[#57534E]">
            {copy.filename}
          </span>
        </div>
        <span className="rounded-full border border-[#D8CFC2] bg-[#FAF8F5] px-2 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.05em] text-[#A82414]">
          {copy.badge}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <MarqueeRow items={ROW_TOP} direction="left" />
        <MarqueeRow items={ROW_BOTTOM} direction="right" />
      </div>

      <div className="grid grid-cols-1 gap-2 border-t border-[#E6E0D8] pt-3 sm:grid-cols-3">
        {copy.pillars.map((pillar) => (
          <div
            key={pillar.label}
            className="flex flex-col gap-0.5 rounded-xl border border-[#E6E0D8] bg-[#FAF8F5] px-3 py-2"
          >
            <span className="font-mono text-[9px] font-semibold tracking-[0.08em] text-[#78716C]">
              {pillar.label}
            </span>
            <span className="text-[12px] font-semibold text-[#161413]">
              {pillar.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
