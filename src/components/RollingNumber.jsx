import { useEffect, useMemo, useRef, useState } from "react";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/**
 * Builds a vertical reel of digits ending on `targetDigit` so the column
 * spins smoothly like a mechanical suitcase combination lock.
 */
function buildReel(targetDigit, steps, direction) {
  const target = Number(targetDigit);
  const reel = [];

  if (direction === "down") {
    // Target sits at index 0; reel starts at index `steps` and rolls downward to 0
    for (let i = 0; i <= steps; i += 1) {
      reel.push(DIGITS[(target + i) % 10]);
    }
  } else {
    // Start sits at index 0; reel rolls upward to target at index `steps`
    const start = (target - steps + 10) % 10;
    for (let i = 0; i <= steps; i += 1) {
      reel.push(DIGITS[(start + i) % 10]);
    }
  }

  return reel;
}

/**
 * Mechanical odometer / suitcase-lock rolling number animation.
 * - Rolls only numeric digits (0-9); leaves commas, '+', and letters crisp & fixed.
 * - Waits for `ready` (preloader dismissed) + IntersectionObserver visibility so the
 *   user always sees the satisfying spin.
 * - Replays cleanly when scrolled out below viewport and re-entered.
 */
export default function RollingNumber({ value, ready = true }) {
  const containerRef = useRef(null);
  const [rolling, setRolling] = useState(false);

  const chars = useMemo(() => {
    let digitIndex = 0;
    return value.split("").map((ch, idx) => {
      const isDigit = ch >= "0" && ch <= "9";
      if (!isDigit) {
        return { key: `${idx}-${ch}`, isDigit: false, char: ch };
      }

      // Slow, silky mechanical dial roll (clearly visible before gently locking in)
      const currentDigitIdx = digitIndex;
      digitIndex += 1;
      const direction = currentDigitIdx % 2 === 0 ? "up" : "down";
      const steps = 4 + (currentDigitIdx % 3);
      const reel = buildReel(ch, steps, direction);
      const durationMs = 1750 + currentDigitIdx * 240;
      const delayMs = 120 + currentDigitIdx * 110;

      return {
        key: `${idx}-${ch}`,
        isDigit: true,
        char: ch,
        direction,
        reel,
        durationMs,
        delayMs,
      };
    });
  }, [value]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !ready) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      setRolling(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Double rAF guarantees initial translateY(0) paints before transitioning
            window.requestAnimationFrame(() => {
              window.requestAnimationFrame(() => {
                setRolling(true);
              });
            });
          } else if (entry.boundingClientRect.top > 0) {
            // Reset so it rolls again cleanly on scroll back down
            setRolling(false);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ready]);

  return (
    <span
      ref={containerRef}
      aria-label={value}
      className="inline-flex items-center tabular-nums leading-[1.15]"
    >
      {chars.map((item) => {
        if (!item.isDigit) {
          return (
            <span
              key={item.key}
              aria-hidden="true"
              className={`inline-flex h-[1.15em] items-center leading-none ${
                item.char === " " ? "w-[0.28em]" : ""
              }`}
            >
              {item.char}
            </span>
          );
        }

        const lastIndex = item.reel.length - 1;
        const maxShift = (lastIndex / item.reel.length) * 100;
        // "up": start at 0% (top) -> move up to -maxShift% (target at end)
        // "down": start at -maxShift% (bottom) -> move down to 0% (target at start)
        const translatePercent =
          item.direction === "down"
            ? rolling
              ? 0
              : -maxShift
            : rolling
              ? -maxShift
              : 0;

        return (
          <span
            key={item.key}
            aria-hidden="true"
            className="relative inline-block h-[1.15em] overflow-hidden align-middle"
          >
            <span
              className="flex flex-col will-change-transform"
              style={{
                transform: `translate3d(0, ${translatePercent}%, 0)`,
                transition: rolling
                  ? `transform ${item.durationMs}ms cubic-bezier(0.22, 1, 0.36, 1) ${item.delayMs}ms`
                  : "none",
              }}
            >
              {item.reel.map((d, i) => (
                <span
                  key={`${item.key}-${i}`}
                  className="flex h-[1.15em] items-center justify-center leading-none"
                >
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
