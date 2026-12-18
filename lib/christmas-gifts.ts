// Santa's presents. How many a visitor has caught is kept for the browser
// session, so the counter survives page loads but starts over next visit.

export const GIFTS = [
  "+1000 aura ✨",
  "a deploy that works first try 🚀",
  "zero merge conflicts in 2027",
  "unlimited iced coffee ☕",
  "code review: LGTM, no notes 💅",
  "a bug that fixes itself 🐛",
  "main character energy for all of 2027 🌟",
];

export const GIFTS_CHANGED = "xmas:gifts-changed";

const KEY = "santa-gifts-caught";
let memoryCount = 0; // used when sessionStorage is blocked

function read() {
  try {
    const value = sessionStorage.getItem(KEY);
    return value ? Number(value) || 0 : memoryCount;
  } catch {
    return memoryCount;
  }
}

function write(count: number) {
  memoryCount = count;
  try {
    sessionStorage.setItem(KEY, String(count));
  } catch {
    // Storage blocked: the in-memory count still works for this page.
  }
  window.dispatchEvent(new CustomEvent(GIFTS_CHANGED, { detail: count }));
}

// Gifts caught so far, capped at the number of gifts.
export function caughtSoFar() {
  return Math.min(read(), GIFTS.length);
}

// Catch the next present. The finale fires once, on the last new gift;
// after that the gifts just cycle.
export function catchGift() {
  const before = read();
  const caught = before + 1;
  write(caught);
  return {
    gift: GIFTS[before % GIFTS.length],
    caught: Math.min(caught, GIFTS.length),
    finale: caught === GIFTS.length,
  };
}
