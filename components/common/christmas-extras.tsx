"use client";

import * as React from "react";

import { siteConfig } from "@/config/site";

const AWAY_TITLE = "come back, santa's waiting 🎅";

const STAR_ICON =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#0c2722"/><path d="M16 4.5l3.3 7.6 8.200.7-6.200 5.400 1.900 8-7.200-4.300-7.200 4.300 1.900-8-6.200-5.400 8.200-.7z" fill="#fac94d"/></svg>`
  );

const SANTA_ART = String.raw`
       ___
      /___\_o
     ( o.o )      ho ho ho
    (  ~~~  )     you found the console 👀
     \_____/
`;

// Christmas touches outside the page itself: a note for whoever opens
// DevTools, a star favicon, and a tab title that calls people back.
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
    icons.forEach((link) => (link.href = STAR_ICON));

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
