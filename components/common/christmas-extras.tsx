"use client";

import * as React from "react";

import { siteConfig } from "@/config/site";

const AWAY_TITLE = "come back, santa's waiting 🎅";

const TREE_ICON =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🎄</text></svg>`
  );

const SANTA_ART = String.raw`
       ___
      /___\_o
     ( o.o )      ho ho ho
    (  ~~~  )     you found the console 👀
     \_____/
`;

// Christmas touches outside the page itself: a note for whoever opens
// DevTools, a tree favicon, and a tab title that calls people back.
export function ChristmasExtras() {
  React.useEffect(() => {
    if (document.documentElement.dataset.season !== "christmas") return;

    console.log(`%c${SANTA_ART}`, "color:#c62f3e;font-family:monospace");
    console.log(
      "%cI'm open to remote work → hoysengleang617@gmail.com%c\ncode: " +
        siteConfig.links.github,
      "font-size:13px;font-weight:600;color:#1f7a4d",
      "font-size:12px;color:inherit"
    );

    const icons = Array.from(
      document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]')
    );
    const originals = icons.map((link) => link.href);
    icons.forEach((link) => (link.href = TREE_ICON));

    let title = document.title;
    const onVisibility = () => {
      if (document.hidden) {
        title = document.title;
        document.title = AWAY_TITLE;
      } else if (document.title === AWAY_TITLE) {
        document.title = title;
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      icons.forEach((link, i) => (link.href = originals[i]));
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return null;
}
