// Christmas decorations. Always rendered, but hidden by CSS (.xmas-only)
// unless <html data-season="christmas"> is set; see config/season.ts.
// Styles are in app/christmas.css.

// Fixed precision, so the server and the browser print the same numbers.
const n = (value: number) => Number(value.toFixed(1));

const SWAGS = 18;
const SWAG_WIDTH = 150;

// One string of warm bulbs, looped along the bottom of the header.
export function ChristmasLights() {
  return (
    <div aria-hidden className="xmas-only xmas-lights">
      {Array.from({ length: SWAGS }, (_, swag) => (
        <svg key={swag} viewBox={`0 0 ${SWAG_WIDTH} 34`} fill="none">
          <path
            d={`M0 1 Q${SWAG_WIDTH / 2} 33 ${SWAG_WIDTH} 1`}
            className="xmas-wire"
          />
          {[0.1, 0.3, 0.5, 0.7, 0.9].map((t, i) => (
            <Bulb
              key={t}
              x={n(SWAG_WIDTH * t)}
              y={n(1 + 64 * t * (1 - t) + 4)}
              delay={((swag * 5 + i) * 1.7) % 5}
            />
          ))}
        </svg>
      ))}
    </div>
  );
}

function Bulb({
  x,
  y,
  delay,
  r = 2.4,
}: {
  x: number;
  y: number;
  delay: number;
  r?: number;
}) {
  return (
    <g className="xmas-bulb" style={{ animationDelay: `-${n(delay)}s` }}>
      <circle cx={x} cy={y} r={n(r * 2.6)} opacity={0.16} />
      <circle cx={x} cy={y} r={r} />
    </g>
  );
}

// Where the night meets the page: a drift in the page's own color.
export function SnowEdge() {
  return (
    <svg
      aria-hidden
      className="xmas-only xmas-edge"
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
    >
      <path d="M0 22 C120 6 230 8 360 20 S610 36 760 22 S1010 4 1140 16 S1350 32 1440 18 V41 H0 Z" />
    </svg>
  );
}

const FLAKES = 34;

// Snow stays in the homepage sky, behind the text. Positions come from the
// index, not Math.random(), so the server and client render the same markup.
function Snow() {
  return (
    <div className="xmas-snow">
      {Array.from({ length: FLAKES }, (_, i) => (
        <span
          key={i}
          style={
            {
              left: `${(i * 37) % 100}%`,
              "--size": `${2 + (i % 3)}px`,
              "--drift": `${(i % 2 ? 1 : -1) * (12 + (i % 4) * 10)}px`,
              animationDuration: `${12 + ((i * 7) % 9)}s`,
              animationDelay: `-${n((i * 1.9) % 20)}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

// The homepage sky: Phnom Penh's skyline at night, falling snow, and the
// drift the rest of the page sits on.
export function ChristmasScene() {
  return (
    <div aria-hidden className="xmas-only xmas-scene">
      <Skyline />
      <Snow />
      <SnowEdge />
    </div>
  );
}

// [x, width, height] of the plain blocks behind the landmarks.
const BLOCKS: [number, number, number][] = [
  [0, 46, 44],
  [50, 30, 62],
  [212, 44, 40],
  [260, 28, 58],
  [292, 52, 34],
  [350, 36, 50],
  [392, 60, 30],
  [458, 30, 46],
  [494, 48, 36],
  [548, 34, 58],
  [588, 52, 42],
  [646, 28, 72],
  [680, 46, 50],
  [1046, 40, 64],
  [1092, 30, 96],
  [1000, 34, 58],
  [1126, 34, 56],
  [1222, 44, 50],
  [1384, 26, 70],
  [1414, 30, 48],
];

const GROUND = 240;

function Skyline() {
  return (
    <svg className="xmas-skyline" viewBox="0 0 1440 240" fill="none">
      <g className="xmas-far">
        {BLOCKS.map(([x, w, h]) => (
          <rect key={x} x={x} y={GROUND - h} width={w} height={h} />
        ))}
        {/* Vattanac tower, with its curved back */}
        <path d="M1166 240 V92 C1168 74 1180 62 1196 58 C1206 78 1209 98 1208 118 C1218 121 1219 134 1209 138 V240 Z" />
      </g>

      {/* A few people still awake */}
      <g className="xmas-window">
        {[
          [58, 188],
          [66, 200],
          [268, 192],
          [360, 200],
          [556, 194],
          [654, 178],
          [662, 190],
          [1178, 110],
          [1190, 126],
          [1178, 150],
          [1194, 172],
          [1056, 186],
          [1100, 156],
          [1108, 172],
          [1392, 182],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={4} height={5} />
        ))}
      </g>

      <g className="xmas-near">
        {/* Wat Phnom: a bell-shaped stupa on its hill */}
        <path d="M66 240 C96 214 118 206 142 206 C166 206 190 214 220 240 Z" />
        <path d="M118 208 V200 H124 V194 H128 C129 178 134 170 139 164 L141.2 128 L143.4 164 C148 170 153 178 154 194 H158 V200 H164 V208 Z" />

        {/* Royal Palace: tiered roofs with turned-up corners and a spire */}
        <g transform="translate(850 240)">
          <path d="M-128 0 V-10 H-118 V-42 H118 V-10 H128 V0 Z" />
          <path d="M-134 -48 C-122 -44 -108 -52 -96 -74 H96 C108 -52 122 -44 134 -48 L128 -40 H-128 Z" />
          <path d="M-100 -76 C-88 -72 -76 -82 -66 -102 H66 C76 -82 88 -72 100 -76 L94 -68 H-94 Z" />
          <path d="M-68 -104 C-58 -101 -48 -108 -40 -124 H40 C48 -108 58 -101 68 -104 L62 -96 H-62 Z" />
          <path d="M-24 -120 V-132 H-28 L-18 -142 H-20 L-12 -154 H-14 L-7 -166 L-2 -186 L0 -222 L2 -186 L7 -166 L14 -154 H12 L20 -142 H18 L28 -132 H24 V-120 Z" />
        </g>

        {/* Independence Monument: stacked lotus tiers over an arch */}
        <g transform="translate(1316 240)">
          <path d="M-34 0 V-8 H-26 V-52 H26 V-8 H34 V0 H9 V-24 A9 9 0 0 0 -9 -24 V0 Z" />
          <path d="M-33 -62 L-24 -52 H24 L33 -62 L22 -60 V-70 H-22 V-60 Z" />
          <path d="M-28 -80 L-20 -70 H20 L28 -80 L18 -78 V-88 H-18 V-78 Z" />
          <path d="M-23 -98 L-16 -88 H16 L23 -98 L14 -96 V-105 H-14 V-96 Z" />
          <path d="M-18 -114 L-12 -105 H12 L18 -114 L9 -112 C8 -122 3 -128 0 -140 C-3 -128 -8 -122 -9 -112 Z" />
        </g>

        <SugarPalm x={24} y={240} scale={0.3} />
        <SugarPalm x={318} y={240} scale={0.26} />
        <SugarPalm x={346} y={240} scale={0.34} />
        <SugarPalm x={612} y={240} scale={0.3} />
        <SugarPalm x={702} y={240} scale={0.38} />
        <SugarPalm x={1012} y={240} scale={0.36} />
        <SugarPalm x={1252} y={240} scale={0.3} />
        <SugarPalm x={1418} y={240} scale={0.4} />
      </g>

      {/* Light between the palace columns */}
      <g className="xmas-window">
        {[-104, -84, -64, -44, 32, 52, 72, 92].map((x) => (
          <rect key={x} x={850 + x} y={206} width={12} height={20} />
        ))}
        <path d="M838 230 V210 A12 12 0 0 1 862 210 V230 Z" />
      </g>
    </svg>
  );
}

// A sugar palm is a slim trunk under a round head of stiff fans. This is one
// fan: a stalk from the center, then blades with deep gaps between them.
const FAN = (() => {
  const blades = 7;
  const base = 12; // where the stalk ends and the blades start
  const at = (step: number, r: number) => {
    const angle = ((step / blades) * 170 - 85) * (Math.PI / 180);
    return `${n(base + Math.cos(angle) * r)} ${n(Math.sin(angle) * r)}`;
  };
  const points = Array.from({ length: blades }, (_, i) => {
    const reach = 31 - Math.abs(i - (blades - 1) / 2) * 2.2;
    return `L${at(i + 0.02, 15)} L${at(i + 0.5, reach)} L${at(i + 0.98, 15)}`;
  }).join(" ");
  return `M0 -0.8 L${base} -0.8 ${points} L${base} 0.8 L0 0.8 Z`;
})();

const FANS = Array.from({ length: 9 }, (_, i) => n((360 / 9) * i - 90));

// Three rounds of fans, back to front: smaller and lighter each time.
const ROUNDS = [
  { scale: 1.1, turn: 0, className: "xmas-frond-back" },
  { scale: 0.86, turn: 20, className: "xmas-frond-mid" },
  { scale: 0.56, turn: 6, className: "xmas-frond-front" },
];

function PalmHead() {
  return (
    <>
      {ROUNDS.map(({ scale, turn, className }) => (
        <g key={turn} className={className}>
          {FANS.map((angle) => (
            <path
              key={angle}
              d={FAN}
              transform={`rotate(${n(angle + turn)}) scale(${scale})`}
            />
          ))}
        </g>
      ))}
      <circle r={9} className="xmas-frond-front" />
    </>
  );
}

function SugarPalm({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-7 0 C-5 -80 -4 -150 -4 -230 H4 C4 -150 5 -80 7 0 Z" />
      <g transform="translate(0 -236)">
        <PalmHead />
      </g>
    </g>
  );
}

// The Christmas tree, Cambodian edition: a sugar palm wound with lights.
export function ChristmasTree() {
  const turns = Array.from({ length: 7 }, (_, i) => 146 + i * 21);

  return (
    <svg
      viewBox="0 0 160 310"
      fill="none"
      className="h-full w-full"
      aria-hidden
    >
      <path
        className="xmas-trunk"
        d="M71 302 C74 230 75 160 76 82 H84 C85 160 86 230 89 302 Z"
      />
      <g className="xmas-fronds" transform="translate(80 80) scale(1.5)">
        <PalmHead />
      </g>

      {/* lights around the trunk */}
      {turns.map((y, i) => (
        <path
          key={y}
          className="xmas-wire"
          d={`M${n(74.5 - i * 0.4)} ${y + 5} Q80 ${y + 7} ${n(85.5 + i * 0.4)} ${y - 5}`}
        />
      ))}
      {turns.map((y, i) => (
        <Bulb
          key={y}
          x={i % 2 ? 77 : 83}
          y={i % 2 ? y + 4 : y - 1}
          delay={i * 0.6}
        />
      ))}

      {/* and through the fans */}
      {FANS.map((angle, i) => {
        const r = i % 2 ? 54 : 34;
        const a = (angle * Math.PI) / 180;
        return (
          <Bulb
            key={angle}
            x={n(80 + Math.cos(a) * r)}
            y={n(80 + Math.sin(a) * r)}
            r={2.8}
            delay={(i * 1.3) % 5}
          />
        );
      })}

      {/* presents */}
      <Present x={96} y={274} w={34} h={28} />
      <Present x={38} y={282} w={26} h={20} pale />
    </svg>
  );
}

function Present({
  x,
  y,
  w,
  h,
  pale,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  pale?: boolean;
}) {
  const mid = x + w / 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        className={pale ? "xmas-white" : "xmas-red"}
      />
      <rect
        x={mid - 2}
        y={y}
        width={4}
        height={h}
        className={pale ? "xmas-red" : "xmas-gold"}
      />
      <path
        d={`M${mid} ${y} c-10 -10 -14 0 0 0 c14 0 10 -10 0 0`}
        strokeWidth={2}
        className={pale ? "xmas-line-red" : "xmas-line-gold"}
      />
    </g>
  );
}

// The present in the gift surprise. The lid is its own group so it can fly.
export function GiftBox() {
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden className="xmas-box">
      <rect x="32" y="84" width="136" height="100" className="xmas-red" />
      <rect x="32" y="84" width="136" height="14" className="xmas-red-deep" />
      <rect x="88" y="84" width="24" height="100" className="xmas-gold" />
      <g className="xmas-box-lid">
        <path
          d="M100 52 C70 8 34 26 52 44 C62 54 84 54 100 52 C130 8 166 26 148 44 C138 54 116 54 100 52 Z"
          strokeWidth={9}
          strokeLinejoin="round"
          className="xmas-line-gold"
        />
        <rect x="22" y="54" width="156" height="32" className="xmas-red" />
        <rect x="88" y="54" width="24" height="32" className="xmas-gold" />
      </g>
    </svg>
  );
}
