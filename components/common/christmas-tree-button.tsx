"use client";

import * as React from "react";

import { ChristmasTree } from "@/components/common/christmas";
import { burst } from "@/lib/christmas-fx";

// Gets sillier the more you click.
const TREE_LINES = [
  "it's giving festive 🎄",
  "ate and left no crumbs ✨",
  "the tree said thank u 🥹",
  "certified nice list moment",
  "ho ho ho-ly slay 💅",
  "main character energy 🌟",
  "bestie the ornaments are dizzy 😵‍💫",
  "ok you can stop now 😭",
];

export function ChristmasTreeButton() {
  const [shake, setShake] = React.useState(0);
  const [line, setLine] = React.useState<string | null>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout>>();

  React.useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <div className="relative h-full w-full">
      <button
        type="button"
        aria-label="Shake the Christmas tree"
        className="xmas-tree-button h-full w-full"
        onClick={(event) => {
          const box = event.currentTarget.getBoundingClientRect();
          burst(box.left + box.width / 2, box.top + box.height / 3, [
            "🎁",
            "✨",
            "❄️",
            "⭐",
            "🎄",
          ]);
          setShake((n) => n + 1);
          setLine(TREE_LINES[shake % TREE_LINES.length]);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => setLine(null), 2200);
        }}
      >
        <span key={shake} className={shake ? "xmas-shake block h-full" : "block h-full"}>
          <ChristmasTree />
        </span>
      </button>
      <span aria-live="polite" className="xmas-bubble xmas-bubble-tree" hidden={!line}>
        {line}
      </span>
    </div>
  );
}
