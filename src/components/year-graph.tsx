"use client";

import { useEffect, useRef } from "react";
import { DUSK } from "./footer-art";

// GitHub Wrapped's tile: Luan's 2026 as the contribution graph, drawn in the
// lines' dusk the way the app's README banner draws it. A column a week,
// Sunday on top; a day takes GitHub's level as violet, plum, ember or gold,
// and a quiet one is a violet speck. The weeks fill in one after another once
// the tile is in view, like the app's first screen, and hovering or focusing
// the link lights the biggest day white. Under reduced motion the year is
// simply there. The canvas is the tile's `data-calm`, so the night stays
// plain under it.

const FIRST = 4; // 1 January 2026 was a Thursday
const WEEKS = 53;
const WEEK = 30; // ms each week takes to fill in
const LIT = "#ffffff";

/** `levels`: GitHub's 0-4 for each day since 1 January; `peak`: the biggest
 *  day's index; `delay`: ms after page load before the weeks may fill in. */
export function YearGraph({
  levels,
  peak,
  delay,
}: {
  levels: number[];
  peak: number;
  delay: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    const link = canvas?.closest("a");
    if (!canvas || !ctx || !link) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const weeks = Math.ceil((FIRST + levels.length) / 7);
    let shown = still ? weeks : 0;
    let begun = 0;
    let frame = 0;
    const lit = { hover: false, focus: false };

    const draw = () => {
      // whole device pixels, so every day is the same size
      const pitch = Math.floor(canvas.width / WEEKS);
      const size = pitch - Math.max(1, Math.round(pitch / 5));
      const speck = Math.max(1, Math.round(size / 3));
      const inset = Math.floor((size - speck) / 2);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      levels.forEach((level, i) => {
        const week = Math.floor((FIRST + i) / 7);
        if (week >= shown) return;
        const x = week * pitch;
        const y = ((FIRST + i) % 7) * pitch;
        if (!level) {
          ctx.fillStyle = DUSK[0];
          ctx.fillRect(x + inset, y + inset, speck, speck);
          return;
        }
        ctx.fillStyle =
          i === peak && (lit.hover || lit.focus) ? LIT : DUSK[level - 1];
        ctx.fillRect(x, y, size, size);
      });
    };

    const tick = (now: number) => {
      shown = Math.min(weeks, Math.floor((now - begun) / WEEK) + 1);
      draw();
      frame = shown < weeks ? requestAnimationFrame(tick) : 0;
    };

    let timer = 0;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        if (still) return;
        // in view at load: wait out the section's entrance
        timer = window.setTimeout(
          () => {
            begun = performance.now();
            frame = requestAnimationFrame(tick);
          },
          Math.max(0, delay - performance.now()),
        );
      },
      { threshold: 0.25 },
    );
    seen.observe(canvas);

    const resize = new ResizeObserver(() => {
      const box = canvas.getBoundingClientRect();
      const dpr = devicePixelRatio || 1;
      canvas.width = Math.round(box.width * dpr);
      canvas.height = Math.round(box.height * dpr);
      draw();
    });
    resize.observe(canvas);

    const set = (key: keyof typeof lit, on: boolean) => {
      lit[key] = on;
      draw();
    };
    const enter = () => set("hover", true);
    const leave = () => set("hover", false);
    const focus = () => set("focus", link.matches(":focus-visible"));
    const blur = () => set("focus", false);
    link.addEventListener("pointerenter", enter);
    link.addEventListener("pointerleave", leave);
    link.addEventListener("focus", focus);
    link.addEventListener("blur", blur);
    return () => {
      seen.disconnect();
      resize.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      link.removeEventListener("pointerenter", enter);
      link.removeEventListener("pointerleave", leave);
      link.removeEventListener("focus", focus);
      link.removeEventListener("blur", blur);
    };
  }, [levels, peak, delay]);

  return (
    // biome-ignore lint/a11y/noAriaHiddenOnFocusable: a canvas isn't focusable; this one is art
    <canvas
      ref={ref}
      data-calm
      aria-hidden="true"
      className="relative block aspect-[53/7] w-full"
    />
  );
}
