"use client";

import * as React from "react";

import {
  SUMMON_SANTA,
  burst,
  dropGift,
  openGift,
  trail,
} from "@/lib/christmas-fx";
import { catchGift } from "@/lib/christmas-gifts";

const SEEN_KEY = "santa-flyby-seen";

const SANTA_LINES = [
  "caught in 4k 📸",
  "ho ho ho, no cap 🎅",
  "gift dropped, u ate that 🎁",
  "bestie i'm on a schedule 😭",
  "nice list? it's giving yes ✨",
];

// On the homepage he flies between the greeting and the skyline. Anywhere
// else, or once that part is scrolled away, the stylesheet's default is used.
function overTheRooftops() {
  const greeting = document.querySelector(".xmas-hero-copy");
  if (!greeting) return undefined;
  const top = greeting.getBoundingClientRect().bottom + 42; // room for his label
  return top > 104 && top + 60 < window.innerHeight ? top : undefined;
}

// Santa's sleigh crosses the screen once per browser session,
// only while the Christmas theme is on (see config/season.ts). Click him
// mid-flight for a present; the footer button calls him back on purpose.
export function SantaFlyby() {
  // Bumped for each flight; 0 means nobody is flying. Changing the key
  // restarts the animation if he's summoned mid-flight.
  const [flight, setFlight] = React.useState(0);
  const [line, setLine] = React.useState<string | null>(null);
  const [top, setTop] = React.useState<number>();
  const clicks = React.useRef(0);

  React.useEffect(() => {
    const summon = () => {
      setLine(null);
      setTop(overTheRooftops());
      setFlight((n) => n + 1);
    };
    window.addEventListener(SUMMON_SANTA, summon);

    if (document.documentElement.dataset.season !== "christmas") {
      return () => window.removeEventListener(SUMMON_SANTA, summon);
    }
    let seen = false;
    try {
      seen = Boolean(sessionStorage.getItem(SEEN_KEY));
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Storage blocked (private mode etc.): fly anyway, just not remembered.
    }
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!seen && !reduced) summon();

    return () => window.removeEventListener(SUMMON_SANTA, summon);
  }, []);

  const sleigh = React.useRef<HTMLSpanElement>(null);

  // Drop gold dust from the back of the sleigh while it's in the air.
  React.useEffect(() => {
    if (!flight) return;
    const id = setInterval(() => {
      const box = sleigh.current?.getBoundingClientRect();
      if (box) trail(box.left + box.width * 0.04, box.top + box.height * 0.82);
    }, 70);
    return () => clearInterval(id);
  }, [flight]);

  if (!flight) return null;

  return (
    <button
      key={flight}
      type="button"
      tabIndex={-1}
      aria-hidden
      className="xmas-santa print:hidden"
      style={{ top }}
      onClick={(event) => {
        const gift = catchGift();
        dropGift(event.clientX, event.clientY);
        burst(event.clientX, event.clientY, 10);
        setLine(SANTA_LINES[clicks.current++ % SANTA_LINES.length]);
        setTimeout(() => openGift(gift), 350);
      }}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) {
          setFlight(0);
          setLine(null);
        }
      }}
    >
      <span className="xmas-santa-swoop">
        {line ? (
          <span className="xmas-bubble xmas-bubble-santa">{line}</span>
        ) : (
          <span className="xmas-bubble xmas-bubble-santa">
            tap me for a gift 🎁
          </span>
        )}
        <span ref={sleigh} className="xmas-santa-bob">
          <Sleigh />
        </span>
      </span>
    </button>
  );
}

// Footer link that brings the sleigh back.
export function SummonSanta() {
  return (
    <button
      type="button"
      className="xmas-summon ink-link"
      onClick={() => window.dispatchEvent(new Event(SUMMON_SANTA))}
    >
      summon santa
    </button>
  );
}

function Reindeer({
  x,
  y,
  lag,
  rudolph,
}: {
  x: number;
  y: number;
  lag: number;
  rudolph?: boolean;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(1.15)`}
      style={{ "--lag": `${lag}s` } as React.CSSProperties}
    >
      <g className="xmas-antler">
        <path d="M43 7 C41 2 37 0 32 -1 M39 2 L38 -4 M35.5 0 L31 -5" />
        <path d="M45 6.5 C46 2 49 0 53 -2 M47.5 2 L47 -4 M50.5 -1 L52 -6" />
      </g>
      <path
        className="xmas-deer-line xmas-deer-legs-back"
        d="M15 28 L8 34 L1 33 M18 29 L13 37 L6 40"
      />
      <path
        className="xmas-deer-line xmas-deer-legs-front"
        d="M37 27 L46 30 L45 37 M34 28 L42 35 L39 41"
      />
      <path
        className="xmas-deer"
        d="M10 26 C12 20 20 19 28 20 C33 20.5 36 18 38 14 L41 8.5 C42.5 6 45 5.5 47.5 6.5 L53.5 9.5 C55 10.5 54.5 12.7 52.5 12.8 L47.5 13.5 C46 18 44 23 41 27 C38.5 30.5 34 32 28 31 C22 30.2 17 32 13 31 C9 30 8.5 28.5 10 26 Z"
      />
      <path
        className="xmas-deer"
        d="M12 24 L5.5 20 L9 28 Z M42.5 8.5 L36.5 7 L41 11.5 Z"
      />
      {rudolph && <circle cx="54" cy="10.5" r="2.6" className="xmas-coat" />}
    </g>
  );
}

function Sleigh() {
  return (
    <svg
      viewBox="0 0 270 76"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full"
    >
      {/* reins */}
      <path
        d="M64 38 Q100 46 146 36 M172 36 Q190 40 214 30"
        strokeWidth={1.2}
        className="xmas-line-gold"
      />
      <Reindeer x={122} y={14} lag={-0.25} />
      <Reindeer x={192} y={8} lag={0} rudolph />

      {/* sack, with a present on top */}
      <rect x="22" y="9" width="15" height="13" className="xmas-coat" />
      <path d="M29.5 9 V22" strokeWidth={2.4} className="xmas-line-gold" />
      <path
        d="M16 46 C8 30 16 19 29 19 C42 19 46 32 42 46 Z"
        className="xmas-sack"
      />

      {/* Santa */}
      <path
        d="M40 48 C40 33 46 27 55 27 C64 27 69 35 69 48 Z"
        className="xmas-coat"
      />
      <path d="M60 36 L67 38" className="xmas-coat-line" />
      <g className="xmas-santa-arm">
        <path d="M46 34 L39 24" className="xmas-coat-line" />
        <circle cx="38.5" cy="22.5" r="2.8" className="xmas-white" />
      </g>
      <circle cx="56" cy="20" r="6" className="xmas-face" />
      <path
        d="M49.5 20 C49 30 54 34 58 33 C63 32 64 26 62.5 21 C59 24 53 24 49.5 20 Z"
        className="xmas-white"
      />
      <path
        d="M49 16 C50 6 40 5 41 13 C44 11 47 13 49 16 Z"
        className="xmas-coat"
      />
      <path d="M49 16 C49 7 60 5 63 15 Z" className="xmas-coat" />
      <path d="M49.5 16 H63" strokeWidth={3.4} stroke="hsl(150 30% 96%)" />
      <circle cx="41" cy="14" r="2.6" className="xmas-white" />

      {/* sleigh */}
      <path
        d="M4 30 C10 28 14 32 16 38 C18 43 23 44 30 44 H72 C80 44 84 40 88 32 C91 25 99 23 103 28 C97 28 97 33 96 38 C94 52 86 60 72 60 H32 C18 60 10 52 9 41 C8.5 36 8 31 4 30 Z"
        className="xmas-red"
      />
      <path
        d="M16 38 C18 43 23 44 30 44 H72 C80 44 84 40 88 32 M34 60 V68 M72 60 V68 M12 68 H92 C102 68 108 62 107 54"
        strokeWidth={2.4}
        className="xmas-line-gold"
      />
    </svg>
  );
}
