// Christmas decorations. Always rendered, but hidden by CSS (.xmas-only)
// unless <html data-season="christmas"> is set; see config/season.ts.

const BULBS = 32;
const FLAKES = 28;

// A string of lights hanging under the header.
export function ChristmasLights() {
  return (
    <div aria-hidden className="xmas-only xmas-lights">
      {Array.from({ length: BULBS }, (_, i) => (
        <span key={i} style={{ animationDelay: `${(i * 0.37) % 2.4}s` }} />
      ))}
    </div>
  );
}

// Light snowfall. Positions come from the index, not Math.random(), so the
// server and client render the same markup.
export function ChristmasSnow() {
  return (
    <div aria-hidden className="xmas-only xmas-snow">
      {Array.from({ length: FLAKES }, (_, i) => (
        <span
          key={i}
          style={
            {
              left: `${(i * 37) % 100}%`,
              "--size": `${2 + (i % 3)}px`,
              "--drift": `${(i % 2 ? 1 : -1) * (10 + (i % 4) * 8)}px`,
              animationDuration: `${11 + ((i * 7) % 9)}s`,
              animationDelay: `-${(i * 1.9) % 18}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

// A line-drawn tree in the same style as the homepage project sketches.
export function ChristmasTree() {
  const ornaments: [number, number, string][] = [
    [52, 50, "red"],
    [70, 54, "gold"],
    [44, 74, "gold"],
    [64, 72, "red"],
    [80, 78, "green"],
    [36, 102, "red"],
    [56, 98, "green"],
    [74, 104, "gold"],
    [88, 100, "red"],
  ];

  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full"
      aria-hidden
    >
      <path
        className="xmas-star"
        d="M60 8 l3 7 7 .5 -5.5 4.5 2 7 -6.5 -4 -6.5 4 2 -7 -5.5 -4.5 7 -.5z"
      />
      <path d="M60 28 L38 58 h10 L30 84 h12 L22 112 h76 L78 84 h12 L72 58 h10 Z" />
      <path d="M54 112 v14 h12 v-14" />
      {/* garland */}
      <path d="M44 50 q16 10 30 -2" strokeDasharray="2 2" />
      <path d="M38 76 q22 12 46 -2" strokeDasharray="2 2" />
      <path d="M30 104 q30 12 62 -4" strokeDasharray="2 2" />
      {ornaments.map(([cx, cy, color], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={2.6}
          className={`xmas-ornament xmas-${color}`}
          style={{ animationDelay: `${(i * 0.45) % 2.4}s` }}
        />
      ))}
      {/* presents */}
      <rect x="74" y="118" width="16" height="10" />
      <path d="M82 118 v10 M78 118 q4 -5 4 0 q0 -5 4 0" />
      <rect x="32" y="120" width="12" height="8" />
      <path d="M38 120 v8" />
    </svg>
  );
}
