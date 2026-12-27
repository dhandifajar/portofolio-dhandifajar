import { cn } from "@/lib/utils";

interface SectionDividerProps {
  label: string;
  variant?:
    | "grand-horizon"
    | "golden-drifts"
    | "seigaiha-ridge"
    | "crimson-crest";
  from?: "canvas" | "subtle";
  to?: "canvas" | "subtle";
  flip?: boolean;
  compact?: boolean;
  className?: string;
}

function SeigaihaFan({
  cx,
  cy,
  r = 56,
}: {
  cx: number;
  cy: number;
  r?: number;
}) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#A82414" />
      <circle
        cx={cx}
        cy={cy}
        r={r * 0.86}
        fill="none"
        stroke="#F4C860"
        strokeWidth="3.2"
      />
      <circle
        cx={cx}
        cy={cy}
        r={r * 0.7}
        fill="none"
        stroke="#FAF8F5"
        strokeOpacity="0.82"
        strokeWidth="2.2"
      />
      <circle
        cx={cx}
        cy={cy}
        r={r * 0.54}
        fill="none"
        stroke="#F4C860"
        strokeWidth="3"
      />
      <circle
        cx={cx}
        cy={cy}
        r={r * 0.38}
        fill="none"
        stroke="#FAF8F5"
        strokeOpacity="0.72"
        strokeWidth="2"
      />
      <circle
        cx={cx}
        cy={cy}
        r={r * 0.22}
        fill="none"
        stroke="#F4C860"
        strokeWidth="2.5"
      />
    </g>
  );
}

function Blossom({
  cx,
  cy,
  scale = 1,
  color = "#A82414",
}: {
  cx: number;
  cy: number;
  scale?: number;
  color?: string;
}) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <circle cx="0" cy="-7.5" r="5.5" fill={color} />
      <circle cx="7.5" cy="0" r="5.5" fill={color} />
      <circle cx="0" cy="7.5" r="5.5" fill={color} />
      <circle cx="-7.5" cy="0" r="5.5" fill={color} />
      <circle cx="0" cy="0" r="3" fill="#F5CC65" />
    </g>
  );
}

function WindRibbon({
  x,
  y,
  scale = 1,
}: {
  x: number;
  y: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="0" y="0" width="112" height="7" rx="3.5" fill="#E0AC3A" />
      <rect x="26" y="10" width="136" height="7" rx="3.5" fill="#F5CC65" />
      <rect x="74" y="20" width="76" height="6" rx="3" fill="#E0AC3A" />
      <circle cx="152" cy="3.5" r="3" fill="#E0AC3A" />
      <circle cx="12" cy="13.5" r="2.8" fill="#F5CC65" />
    </g>
  );
}

function GoldSpiral({
  cx,
  cy,
  r = 18,
  flip = false,
  color = "#CF9022",
}: {
  cx: number;
  cy: number;
  r?: number;
  flip?: boolean;
  color?: string;
}) {
  return (
    <g transform={`translate(${cx} ${cy}) ${flip ? "scale(-1 1)" : ""}`}>
      <path
        d={`M ${-r * 0.25} 0 A ${r * 0.25} ${r * 0.25} 0 1 1 ${r * 0.25} 0 A ${r * 0.55} ${r * 0.55} 0 1 1 ${-r * 0.65} ${-r * 0.15} A ${r * 0.9} ${r * 0.9} 0 0 1 ${r * 0.72} ${-r * 0.6}`}
        fill="none"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </g>
  );
}

function GrandHorizonSvg() {
  return (
    <g>
      {/* Deep crimson sun peeking left-center */}
      <circle cx="440" cy="84" r="56" fill="#7E1109" />

      {/* Horizontal golden wind ribbons */}
      <WindRibbon x={545} y={24} scale={1.15} />
      <WindRibbon x={92} y={18} scale={0.72} />

      {/* Accent blossoms */}
      <Blossom cx={745} cy={46} scale={1.12} color="#B52214" />
      <Blossom cx={522} cy={38} scale={0.68} color="#A82414" />
      <Blossom cx={1125} cy={28} scale={0.82} color="#D9411E" />

      {/* Right sweeping crimson cloud billows with golden spirals */}
      <path
        d="M890 132 L890 112 C890 88 914 78 938 86 C944 50 982 32 1018 46 C1044 10 1102 6 1138 36 C1176 4 1246 8 1278 44 C1314 14 1378 20 1408 58 L1440 48 L1440 132 Z"
        fill="#A82414"
      />
      <path
        d="M950 132 C950 100 982 86 1010 98 C1028 66 1074 58 1104 82 C1138 48 1200 54 1226 88 C1262 64 1316 74 1336 106 C1368 82 1412 88 1440 110 L1440 132 Z"
        fill="#C02A18"
      />
      <GoldSpiral cx={1028} cy={86} r={24} color="#F4C860" />
      <GoldSpiral cx={1178} cy={72} r={28} flip color="#F4C860" />
      <GoldSpiral cx={1330} cy={86} r={24} color="#F4C860" />
      <GoldSpiral cx={1252} cy={112} r={17} color="#E0A634" />

      {/* Left billowing golden cloud cluster */}
      <path
        d="M-20 132 L-20 82 C20 56 68 58 98 80 C122 44 176 40 206 70 C236 32 300 32 330 70 C366 64 402 84 414 114 L424 132 Z"
        fill="#F5CC65"
      />
      <GoldSpiral cx={78} cy={92} r={20} color="#CF9022" />
      <GoldSpiral cx={176} cy={78} r={22} flip color="#CF9022" />
      <GoldSpiral cx={280} cy={82} r={24} color="#CF9022" />
      <Blossom cx={148} cy={52} scale={1.05} color="#A82414" />

      {/* Staggered Seigaiha concentric wave fans */}
      <SeigaihaFan cx={60} cy={138} r={58} />
      <SeigaihaFan cx={170} cy={140} r={62} />
      <SeigaihaFan cx={284} cy={138} r={56} />
      <SeigaihaFan cx={392} cy={140} r={52} />

      <SeigaihaFan cx={550} cy={138} r={58} />
      <SeigaihaFan cx={656} cy={130} r={66} />
      <SeigaihaFan cx={764} cy={138} r={58} />
      <SeigaihaFan cx={868} cy={142} r={52} />
    </g>
  );
}

function GoldenDriftsSvg() {
  return (
    <g>
      {/* Peeking deep crimson sun orbs */}
      <circle cx="980" cy="70" r="46" fill="#7E1109" />
      <circle cx="242" cy="84" r="38" fill="#7E1109" />

      {/* Floating wind ribbons */}
      <WindRibbon x={355} y={20} scale={0.95} />
      <WindRibbon x={1075} y={24} scale={0.9} />

      {/* Full-width undulating crimson cloud base */}
      <path
        d="M-20 132 L-20 74 C22 44 76 48 106 78 C138 38 202 42 232 76 C268 48 326 52 356 84 C394 48 456 50 490 84 C526 58 584 62 614 90 C650 56 710 58 746 86 C784 52 848 54 880 86 C922 46 992 48 1028 84 C1068 50 1134 52 1170 84 C1210 42 1280 42 1316 78 C1356 44 1412 46 1460 76 L1460 132 Z"
        fill="#A82414"
      />
      <GoldSpiral cx={88} cy={90} r={22} color="#F4C860" />
      <GoldSpiral cx={322} cy={96} r={19} flip color="#F4C860" />
      <GoldSpiral cx={712} cy={96} r={21} color="#F4C860" />
      <GoldSpiral cx={1126} cy={92} r={22} flip color="#F4C860" />
      <GoldSpiral cx={1330} cy={88} r={24} color="#F4C860" />

      {/* Three floating warm golden layered clouds */}
      <path
        d="M110 112 C122 86 154 82 174 96 C192 68 238 68 258 92 C282 78 312 88 320 112 L348 112 C348 122 332 126 308 126 L128 126 C108 126 98 118 110 112 Z"
        fill="#F5CC65"
      />
      <GoldSpiral cx={216} cy={98} r={18} color="#CF9022" />

      <path
        d="M500 108 C518 74 562 66 594 84 C616 42 682 38 712 72 C744 50 792 60 806 94 C832 84 858 96 862 114 L880 114 C880 124 854 128 820 128 L528 128 C502 128 492 118 500 108 Z"
        fill="#F5CC65"
      />
      <GoldSpiral cx={644} cy={84} r={22} flip color="#CF9022" />
      <GoldSpiral cx={748} cy={94} r={18} color="#CF9022" />

      <path
        d="M956 112 C970 84 1004 78 1028 94 C1050 64 1098 64 1122 88 C1148 74 1180 86 1190 110 L1212 110 C1212 122 1194 126 1168 126 L978 126 C958 126 946 118 956 112 Z"
        fill="#F5CC65"
      />
      <GoldSpiral cx={1074} cy={96} r={19} color="#CF9022" />

      {/* Accent blossoms */}
      <Blossom cx={622} cy={78} scale={0.95} color="#A82414" />
      <Blossom cx={462} cy={46} scale={0.85} color="#B52214" />
      <Blossom cx={1210} cy={42} scale={1.0} color="#A82414" />
      <Blossom cx={92} cy={38} scale={0.8} color="#D9411E" />
    </g>
  );
}

function SeigaihaRidgeSvg() {
  return (
    <g>
      {/* Sun orb right-center */}
      <circle cx="888" cy="72" r="50" fill="#7E1109" />

      {/* Golden wind ribbons */}
      <WindRibbon x={165} y={24} scale={0.86} />
      <WindRibbon x={1020} y={22} scale={1.08} />

      {/* Left crimson cloud crest */}
      <path
        d="M-20 132 L-20 44 C18 16 74 22 104 54 C138 30 190 36 218 72 C248 64 280 82 292 112 L302 132 Z"
        fill="#A82414"
      />
      <GoldSpiral cx={70} cy={66} r={24} color="#F4C860" />
      <GoldSpiral cx={168} cy={84} r={20} flip color="#F4C860" />

      {/* Right crimson cloud crest */}
      <path
        d="M1140 132 L1148 106 C1164 74 1202 64 1234 74 C1262 34 1318 26 1354 54 C1388 22 1430 24 1460 52 L1460 132 Z"
        fill="#A82414"
      />
      <GoldSpiral cx={1242} cy={92} r={21} color="#F4C860" />
      <GoldSpiral cx={1354} cy={70} r={26} flip color="#F4C860" />

      {/* Center golden stylized cloud floating over waves */}
      <path
        d="M452 96 C468 62 508 54 538 72 C562 28 628 24 658 58 C692 38 738 48 754 84 C778 78 802 90 808 108 L434 108 C436 100 444 96 452 96 Z"
        fill="#F5CC65"
      />
      <GoldSpiral cx={596} cy={66} r={22} color="#CF9022" />
      <GoldSpiral cx={696} cy={78} r={17} flip color="#CF9022" />

      {/* Blossoms */}
      <Blossom cx={542} cy={46} scale={1.0} color="#A82414" />
      <Blossom cx={802} cy={38} scale={0.78} color="#B52214" />
      <Blossom cx={346} cy={52} scale={0.88} color="#D9411E" />

      {/* Expansive interlocking Seigaiha wave bed */}
      <SeigaihaFan cx={220} cy={142} r={54} />
      <SeigaihaFan cx={324} cy={132} r={62} />
      <SeigaihaFan cx={434} cy={138} r={58} />
      <SeigaihaFan cx={542} cy={140} r={56} />
      <SeigaihaFan cx={652} cy={132} r={64} />
      <SeigaihaFan cx={764} cy={138} r={58} />
      <SeigaihaFan cx={872} cy={140} r={56} />
      <SeigaihaFan cx={980} cy={132} r={62} />
      <SeigaihaFan cx={1088} cy={140} r={56} />
      <SeigaihaFan cx={1192} cy={144} r={52} />
    </g>
  );
}

function CrimsonCrestSvg() {
  return (
    <g>
      {/* Flanking deep crimson suns */}
      <circle cx="534" cy="76" r="46" fill="#7E1109" />
      <circle cx="964" cy="82" r="40" fill="#7E1109" />

      {/* Center floating golden wind ribbon */}
      <WindRibbon x={622} y={24} scale={1.1} />

      {/* Symmetrical organic crimson spiral billows */}
      <path
        d="M-20 132 L-20 38 C28 14 86 24 116 62 C156 32 220 38 250 78 C288 54 342 66 364 102 L380 132 Z"
        fill="#A82414"
      />
      <GoldSpiral cx={86} cy={72} r={26} color="#F4C860" />
      <GoldSpiral cx={206} cy={88} r={22} flip color="#F4C860" />

      <path
        d="M1068 132 L1082 100 C1106 64 1160 54 1198 76 C1228 36 1290 30 1332 62 C1364 24 1420 14 1460 40 L1460 132 Z"
        fill="#A82414"
      />
      <GoldSpiral cx={1238} cy={88} r={22} color="#F4C860" />
      <GoldSpiral cx={1360} cy={72} r={26} flip color="#F4C860" />

      {/* Central Seigaiha wave cradle */}
      <SeigaihaFan cx={412} cy={142} r={56} />
      <SeigaihaFan cx={522} cy={138} r={58} />
      <SeigaihaFan cx={632} cy={132} r={62} />
      <SeigaihaFan cx={744} cy={130} r={64} />
      <SeigaihaFan cx={856} cy={136} r={58} />
      <SeigaihaFan cx={968} cy={140} r={56} />

      {/* Layered golden clouds hovering over central waves */}
      <path
        d="M578 106 C592 78 624 72 648 86 C668 58 712 58 732 82 C754 68 784 78 794 102 L810 102 C810 112 794 116 772 116 L598 116 C580 116 570 112 578 106 Z"
        fill="#F5CC65"
      />
      <GoldSpiral cx={690} cy={88} r={19} color="#CF9022" />

      {/* Blossoms */}
      <Blossom cx={346} cy={46} scale={1.0} color="#B52214" />
      <Blossom cx={832} cy={44} scale={0.92} color="#A82414" />
      <Blossom cx={1094} cy={48} scale={0.82} color="#D9411E" />
      <Blossom cx={434} cy={62} scale={0.72} color="#A82414" />
    </g>
  );
}

export function SectionDivider({
  label,
  variant = "grand-horizon",
  from = "canvas",
  to = "canvas",
  flip = false,
  compact = false,
  className,
}: SectionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative w-full overflow-hidden select-none",
        from === "subtle" ? "bg-[var(--bg-subtle)]" : "bg-[var(--bg-canvas)]",
        className
      )}
    >
      {/* Subtle editorial coordinate strip in upper sky */}
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-5 pt-4 pb-1 sm:px-8">
        <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.1em] text-[var(--ink-muted)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-crimson)]" />
          <span>[ {label} ]</span>
        </span>
        <span className="h-px flex-1 mx-4 bg-gradient-to-r from-[var(--border-hairline)] to-transparent" />
        <span className="font-mono text-[10px] tracking-[0.08em] text-[var(--accent-crimson)]/65">
          &#47;&#47;
        </span>
      </div>

      {/* Full-bleed Crimson & Gold cloud-wave illustration */}
      <svg
        viewBox="0 0 1440 132"
        preserveAspectRatio="xMidYMax slice"
        className={cn(
          "block w-full",
          compact
            ? "h-[58px] sm:h-[78px] lg:h-[94px]"
            : "h-[74px] sm:h-[104px] lg:h-[128px]",
          flip && "-scale-x-100"
        )}
      >
        {variant === "grand-horizon" && <GrandHorizonSvg />}
        {variant === "golden-drifts" && <GoldenDriftsSvg />}
        {variant === "seigaiha-ridge" && <SeigaihaRidgeSvg />}
        {variant === "crimson-crest" && <CrimsonCrestSvg />}
      </svg>

      {/* Seamless horizon seam connecting straight into next section */}
      <div
        className={cn(
          "-mt-px h-1.5 w-full border-t-2 border-[#8E140B]/85",
          to === "subtle" ? "bg-[var(--bg-subtle)]" : "bg-[var(--bg-canvas)]"
        )}
      />
    </div>
  );
}
