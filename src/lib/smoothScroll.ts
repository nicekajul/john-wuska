import type { MouseEvent } from "react";

const SCROLL_DURATION_MS = 600;

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
}

/**
 * Smoothly scrolls to the in-page section for an anchor href (e.g. "#books")
 * and updates the URL hash without a native jump.
 *
 * This animates the scroll ourselves with requestAnimationFrame rather than
 * relying on native `scrollIntoView({ behavior: "smooth" })`: some browser/
 * OS combinations silently force that to an instant jump (independent of
 * our own prefers-reduced-motion check below), which made section links
 * feel instant instead of smooth.
 *
 * Pass a `beforeScroll` callback for side effects that must run first (e.g.
 * closing a mobile menu) — anything that reflows the page after the scroll
 * starts would cut the animation short.
 */
export function smoothScrollToHash(
  event: MouseEvent<HTMLAnchorElement>,
  href: string,
  beforeScroll?: () => void,
) {
  const target = document.getElementById(href.slice(1));
  if (!target) return;

  event.preventDefault();
  beforeScroll?.();

  const scrollMarginTop = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const targetY = target.getBoundingClientRect().top + window.scrollY - scrollMarginTop;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) {
    window.scrollTo({ top: targetY, behavior: "instant" });
    history.pushState(null, "", href);
    return;
  }

  const startY = window.scrollY;
  const distance = targetY - startY;
  const startTime = performance.now();

  function step(now: number) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / SCROLL_DURATION_MS, 1);
    // behavior: "instant" is required on every frame — without it, the
    // page's CSS `scroll-behavior: smooth` intercepts each call and
    // re-triggers its own browser-driven animation, fighting this loop's
    // easing instead of landing exactly where it's told.
    window.scrollTo({ top: startY + distance * easeInOutQuad(progress), behavior: "instant" });
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
  history.pushState(null, "", href);
}
