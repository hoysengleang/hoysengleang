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


// Santa's sleigh crosses the top of the screen once per browser session,
// only while the Christmas theme is on (see config/season.ts). Click him
// mid-flight for a present; the footer button calls him back on purpose.
export function SantaFlyby() {
  // Bumped for each flight; 0 means nobody is flying. Changing the key
  // restarts the animation if he's summoned mid-flight.
  const [flight, setFlight] = React.useState(0);
  const [line, setLine] = React.useState<string | null>(null);
  const clicks = React.useRef(0);

  React.useEffect(() => {
    const summon = () => {
      setLine(null);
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
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!seen && !reduced) summon();

    return () => window.removeEventListener(SUMMON_SANTA, summon);
  }, []);

  const sleigh = React.useRef<HTMLSpanElement>(null);

  // Drop gold dust from the back of the sleigh while it's in the air.
  React.useEffect(() => {
    if (!flight) return;
    const id = setInterval(() => {
      const box = sleigh.current?.getBoundingClientRect();
      if (box) trail(box.left + box.width * 0.04, box.top + box.height * 0.8);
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
      className="xmas-santa"
      onClick={(event) => {
        const gift = catchGift();
        dropGift(event.clientX, event.clientY);
        burst(event.clientX, event.clientY, ["✨", "⭐", "❄️"], 8);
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
          <span className="xmas-bubble xmas-bubble-santa xmas-hint">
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
      summon santa 🛷
    </button>
  );
}

function Reindeer({ x, lag, rudolph }: { x: number; lag: number; rudolph?: boolean }) {
  return (
    <g transform={`translate(${x} 4) scale(0.95)`}>
      <g className="deer" style={{ "--lag": `${lag}s` } as React.CSSProperties}>
        <path
          d="M8 34 q2 -6 12 -6 h10 q6 0 8 4 q1 5 -4 7 h-20 q-6 0 -6 -5z"
          className="xmas-fur"
        />
        <path d="M8 32 l-4 -4" />
        <path className="deer-legs-front" d="M33 38 l6 6 l4 1 M29 39 l4 8" />
        <path className="deer-legs-back" d="M13 38 l-6 5 l-4 -1 M17 39 l-2 8" />
        <g className="deer-head">
          <path d="M33 30 l5 -10 l5 2 l-3 9" className="xmas-fur" />
          <path
            d="M38 20 q3 -5 8 -3 l7 4 q2 2 -1 3 l-7 0 q-4 1 -7 -4z"
            className="xmas-fur"
          />
          <path d="M40 18 l-5 -2 l4 4" />
          {/* big branching antlers, so nobody mistakes them for horses */}
          <path d="M41 16 c-1 -6 -5 -10 -11 -11 M35 8 l1 -6 M32 6 l-4 -4" />
          <path d="M44 16 c1 -6 4 -9 9 -11 M48 9 l-1 -6 M51 6 l5 -3" />
          <circle cx="45" cy="19" r="0.7" fill="currentColor" stroke="none" />
          {rudolph && (
            <circle
              cx="53.5"
              cy="22"
              r="2.6"
              className="xmas-red xmas-nose"
              stroke="none"
            />
          )}
        </g>
      </g>
    </g>
  );
}

function Sleigh() {
  return (
    <svg
      viewBox="0 0 270 70"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full"
    >
      {/* reins */}
      <path
        d="M56 33 Q105 28 146 40 M178 40 h26"
        strokeDasharray="3 2"
        className="xmas-reins"
      />
      <Reindeer x={140} lag={-0.22} />
      <Reindeer x={200} lag={0} rudolph />

      {/* sack of presents */}
      <path d="M14 44 q-4 -16 8 -20 q12 2 10 20 z" className="xmas-sack" />
      {/* the present you can grab: bounces and glows */}
      <g className="santa-gift">
        <rect x="15" y="12" width="13" height="11" rx="1" className="xmas-green" />
        <path d="M21.5 12 v11 M15 17.5 h13" className="xmas-ribbon" />
        <path d="M21.5 12 q-4 -5 -5 -1 q1 2 5 1 q4 -5 5 -1 q-1 2 -5 1" className="xmas-ribbon" />
      </g>
      {/* Santa */}
      <path d="M34 44 q0 -16 11 -16 q11 0 11 16 z" className="xmas-red" />
      <circle cx="45" cy="21" r="6" className="xmas-face" />
      <path d="M39 22 q6 12 12 0" className="xmas-beard" />
      <path d="M39 17 q5 -13 15 -4 l5 7 z" className="xmas-red" />
      <path d="M38.5 17.5 h12" strokeWidth={2.4} className="xmas-trim" />
      <circle cx="59.5" cy="20.5" r="2.2" className="xmas-beard" />
      <g className="santa-arm">
        <path d="M37 34 l-7 -10" strokeWidth={3} className="xmas-arm" />
        <circle cx="29.5" cy="23" r="2.4" className="xmas-mitten" />
      </g>

      {/* sleigh */}
      <path
        d="M8 34 h10 v10 h58 v-10 h10 v10 q0 12 -12 12 h-54 q-12 0 -12 -12 z"
        className="xmas-red"
      />
      <path d="M22 56 v6 M68 56 v6 M4 62 h80 q10 0 10 -9" />
    </svg>
  );
}
