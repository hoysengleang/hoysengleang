"use client";

import * as React from "react";

import { GiftBox } from "@/components/common/christmas";
import { SUMMON_SANTA } from "@/lib/christmas-fx";
import { GIFTS, GIFTS_CHANGED, caughtSoFar } from "@/lib/christmas-gifts";

// "3/7" pill in the corner once the first present is caught.
// Clicking it calls Santa back for the next one.
export function GiftCounter() {
  const [caught, setCaught] = React.useState(0);

  React.useEffect(() => {
    if (document.documentElement.dataset.season !== "christmas") return;
    setCaught(caughtSoFar());
    const update = () => setCaught(caughtSoFar());
    window.addEventListener(GIFTS_CHANGED, update);
    return () => window.removeEventListener(GIFTS_CHANGED, update);
  }, []);

  if (!caught) return null;
  const done = caught >= GIFTS.length;

  return (
    <button
      key={caught}
      type="button"
      className="xmas-counter print:hidden"
      aria-label={`${caught} of ${GIFTS.length} gifts caught. Summon Santa.`}
      onClick={() => window.dispatchEvent(new Event(SUMMON_SANTA))}
    >
      <GiftBox />
      {caught}/{GIFTS.length}
      <span className="xmas-counter-note">
        {done ? "all caught" : "catch santa"}
      </span>
    </button>
  );
}
