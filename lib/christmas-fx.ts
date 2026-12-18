// Small one-off effects for the Christmas theme. Each element removes itself
// when its animation ends, so nothing piles up in the DOM.

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function spawn(className: string, text: string, x: number, y: number) {
  const el = document.createElement("span");
  el.className = className;
  el.textContent = text;
  el.setAttribute("aria-hidden", "true");
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.addEventListener("animationend", () => el.remove());
  document.body.appendChild(el);
  return el;
}

// Emoji flying out in a ring from (x, y).
export function burst(
  x: number,
  y: number,
  emojis: string[],
  count = 12,
  spread = 60
) {
  if (reducedMotion()) return;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const distance = spread * (0.8 + Math.random());
    const el = spawn("xmas-burst", emojis[i % emojis.length], x, y);
    el.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    el.style.setProperty("--dy", `${Math.sin(angle) * distance - 30}px`);
    el.style.setProperty("--spin", `${(Math.random() - 0.5) * 120}deg`);
  }
}

// A present falling out of the sky from (x, y).
export function dropGift(x: number, y: number) {
  if (reducedMotion()) return;
  const el = spawn("xmas-drop", "🎁", x, y);
  el.style.setProperty("--fall", `${window.innerHeight - y - 30}px`);
}

// One speck of gold dust behind the sleigh.
export function trail(x: number, y: number) {
  const el = spawn("xmas-trail", ["✦", "✧", "•"][Math.floor(Math.random() * 3)], x, y);
  el.style.setProperty("--dx", `${(Math.random() - 0.5) * 24}px`);
}

// Open the full-screen gift surprise (see GiftSurprise).
export const OPEN_GIFT = "xmas:open-gift";

export type GiftDetail = { gift: string; caught: number; finale: boolean };

export function openGift(gift: GiftDetail) {
  window.dispatchEvent(new CustomEvent(OPEN_GIFT, { detail: gift }));
}

// Ask the sleigh to fly again (see SantaFlyby).
export const SUMMON_SANTA = "xmas:summon-santa";
