import { useEffect } from "react";

const REVEAL_SELECTOR =
  ".reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-stagger";

/**
 * Sets up:
 * 1. Bi-directional IntersectionObserver reveals (animate IN on enter, OUT when scrolling back up)
 * 2. Automatic staggered delays for children inside `.reveal-stagger`
 * 3. Smooth scroll progress hairline (`--scroll-progress`)
 *
 * Re-runs whenever `routeKey` changes so elements re-bind cleanly after returning from 404.
 */
export function useReveal(routeKey) {
  useEffect(() => {
    const root = document.documentElement;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // 1. Assign smooth staggered delays to grid items
    document.querySelectorAll(".reveal-stagger").forEach((group) => {
      Array.from(group.children).forEach((child, index) => {
        child.style.setProperty(
          "--stagger-delay",
          `${Math.min(index * 70, 490)}ms`
        );
      });
    });

    const elements = document.querySelectorAll(REVEAL_SELECTOR);

    if (prefersReduced || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
    }

    // 2. Bi-directional observer: enter smoothly, exit cleanly when scrolling back up
    const observer =
      !prefersReduced && "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add("is-visible");
                } else if (entry.boundingClientRect.top > 0) {
                  entry.target.classList.remove("is-visible");
                }
              });
            },
            {
              threshold: 0.12,
              rootMargin: "0px 0px -48px 0px",
            }
          )
        : null;

    if (observer) {
      elements.forEach((el) => observer.observe(el));
    }

    // 3. Scroll progress bar via rAF
    let rafId = null;
    const updateScrollVars = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);
      root.style.setProperty("--scroll-progress", progress.toFixed(4));
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollVars);
      }
    };

    updateScrollVars();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [routeKey]);
}
