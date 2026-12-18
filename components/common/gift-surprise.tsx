"use client";

import Link from "next/link";
import * as React from "react";

import { GIFTS } from "@/lib/christmas-gifts";
import { GiftDetail, OPEN_GIFT, burst } from "@/lib/christmas-fx";

const CONFETTI = ["🎉", "✨", "🎊", "💫", "⭐", "❄️", "🎁"];

// How long each step lasts, in ms.
const DROP = 1300; // box falls in and wobbles
const SHOW = 3600; // gift on screen before going back to normal
const RESTORE = 700; // page pieces spring back

type Phase = "drop" | "open" | "closing";

// Full-screen gift reveal. The page "breaks" (html[data-surprise="break"]
// tilts and drops the header, sections and footer), a giant present
// falls in and bursts open, then everything springs back
// (data-surprise="restore") and the attribute is removed. Catching the
// last gift shows a thank-you note that stays until it's dismissed.
export function GiftSurprise() {
  const [detail, setDetail] = React.useState<GiftDetail | null>(null);
  const [phase, setPhase] = React.useState<Phase | null>(null);
  const timers = React.useRef<ReturnType<typeof setTimeout>[]>([]);

  const close = React.useCallback(() => {
    timers.current.forEach(clearTimeout);
    setPhase("closing");
    document.documentElement.dataset.surprise = "restore";
    timers.current = [
      setTimeout(() => {
        delete document.documentElement.dataset.surprise;
        setPhase(null);
      }, RESTORE),
    ];
  }, []);

  React.useEffect(() => {
    const open = (event: Event) => {
      const gift = (event as CustomEvent<GiftDetail>).detail;
      timers.current.forEach(clearTimeout);
      setDetail(gift);
      setPhase("drop");
      document.documentElement.dataset.surprise = "break";
      timers.current = [
        setTimeout(() => {
          setPhase("open");
          const x = innerWidth / 2;
          const y = innerHeight / 2 - 40;
          burst(x, y, CONFETTI, 42, 260);
          if (gift.finale) {
            timers.current.push(
              setTimeout(() => burst(x, y, CONFETTI, 42, 380), 350),
              setTimeout(() => burst(x, y, ["🏆", "🎄", "✨"], 24, 340), 700)
            );
          }
        }, DROP),
      ];
      if (!gift.finale) timers.current.push(setTimeout(close, DROP + SHOW));
    };
    window.addEventListener(OPEN_GIFT, open);
    return () => {
      window.removeEventListener(OPEN_GIFT, open);
      timers.current.forEach(clearTimeout);
      delete document.documentElement.dataset.surprise;
    };
  }, [close]);

  React.useEffect(() => {
    if (!phase || phase === "closing") return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, close]);

  if (!phase || !detail) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Your gift from Santa"
      className="xmas-surprise"
      data-phase={phase}
      onClick={() => phase !== "closing" && close()}
    >
      <span aria-hidden className="xmas-surprise-box">
        {detail.finale ? "🏆" : "🎁"}
      </span>
      <div className="xmas-surprise-reveal" aria-live="polite">
        {detail.finale ? (
          <>
            <span className="xmas-surprise-label">
              gift {GIFTS.length}/{GIFTS.length} · {detail.gift}
            </span>
            <strong className="xmas-surprise-gift">
              you caught every gift 🏆
            </strong>
            <p className="xmas-surprise-note">
              certified nice list. thanks for hanging out on my site this
              christmas, hope 2027 treats you well ✨
              <br />— Sengleang
            </p>
            <span className="xmas-surprise-links">
              <Link href="/blog">read my writing →</Link>
              <a href="mailto:hoysengleang617@gmail.com">say hi 👋</a>
            </span>
          </>
        ) : (
          <>
            <span className="xmas-surprise-label">
              santa says you unwrapped · {detail.caught}/{GIFTS.length}
            </span>
            <strong className="xmas-surprise-gift">{detail.gift}</strong>
          </>
        )}
        <span className="xmas-surprise-hint">tap anywhere to go back</span>
      </div>
    </div>
  );
}
