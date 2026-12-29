import { FILMS } from "@/components/selected-work";

/**
 * Warms the browser cache with the CD shelf's pictures while the visitor is still
 * at the top of the page, so the shelf is ready by the time they scroll to it
 * (the package itself only starts loading about a screen before the section).
 * The URLs and the phone/desktop choice follow cdBrowser.js exactly, so its own
 * fetches are answered from the cache.
 */
const FRAMES = 45; // cdBrowser.js FR
const frameName = (f: number) =>
  f < 4 ? `e${f}` : f > 40 ? `e${f - 37}` : `g${String(f - 4).padStart(2, "0")}`;

export function preloadShelf(base = "/cd/") {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return () => {};

  const small = matchMedia("(pointer: coarse)").matches || Math.min(screen.width, screen.height) < 700;
  const t = small ? "_m" : "";
  // same order the shelf asks for them: discs and spines first, then the case frames
  const urls = [
    ...FILMS.flatMap((f) => [`${base}${f.key}_d${t}.webp`, `${base}${f.key}_s.webp`]),
    ...Array.from({ length: FRAMES }, (_, f) => `${base}${frameName(f)}${t}.webp`),
  ];

  let stopped = false;
  const worker = async () => {
    while (!stopped && urls.length) {
      const url = urls.shift()!;
      try {
        await (await fetch(url, { priority: "low" } as RequestInit)).blob();
      } catch {
        // the shelf will ask again itself
      }
    }
  };

  // start once the page itself has finished loading and the browser is idle
  const begin = () => {
    if (stopped) return;
    for (let k = 0; k < 4; k++) void worker();
  };
  const idle = () => {
    if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(begin, { timeout: 2500 });
    else setTimeout(begin, 800); // Safari has no requestIdleCallback
  };
  if (document.readyState === "complete") idle();
  else window.addEventListener("load", idle, { once: true });

  return () => {
    stopped = true;
    window.removeEventListener("load", idle);
  };
}
