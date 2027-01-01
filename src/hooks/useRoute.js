import { useCallback, useEffect, useState } from "react";

/**
 * Valid single-page routes mapped to their section element ID (or null for top).
 */
export const SECTION_ROUTES = {
  "/": null,
  "/about": "about",
  "/services": "services",
  "/features": "features",
  "/contact": "contact",
};

const ROUTE_TITLES = {
  "/": "Ashirwad Invisible",
  "/about": "Ashirwad Invisible",
  "/services": "Ashirwad Invisible",
  "/features": "Ashirwad Invisible",
  "/contact": "Ashirwad Invisible",
};

export function normalizePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

function easeOutQuint(t) {
  return 1 - Math.pow(1 - t, 5);
}

let activeScrollAnimId = null;

function cancelScrollAnim() {
  if (activeScrollAnimId !== null) {
    window.cancelAnimationFrame(activeScrollAnimId);
    activeScrollAnimId = null;
  }
}

export function smoothScrollToSection(sectionId) {
  cancelScrollAnim();

  const headerOffset = sectionId ? 76 : 0;
  const target = sectionId ? document.getElementById(sectionId) : null;
  if (sectionId && !target) return;

  const startY = window.scrollY;
  const targetY = target
    ? Math.max(
        target.getBoundingClientRect().top + window.scrollY - headerOffset,
        0
      )
    : 0;
  const distance = targetY - startY;

  if (Math.abs(distance) < 4) return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReduced) {
    window.scrollTo({ top: targetY, behavior: "instant" });
    return;
  }

  const duration = Math.min(Math.max(Math.abs(distance) * 0.55, 480), 900);
  const startTime = performance.now();

  const step = (now) => {
    const elapsed = now - startTime;
    const t = Math.min(elapsed / duration, 1);
    const eased = easeOutQuint(t);
    window.scrollTo({ top: startY + distance * eased, behavior: "instant" });

    if (t < 1) {
      activeScrollAnimId = window.requestAnimationFrame(step);
    } else {
      activeScrollAnimId = null;
    }
  };

  activeScrollAnimId = window.requestAnimationFrame(step);
}

export function useRoute() {
  const [pathname, setPathname] = useState(() =>
    normalizePath(window.location.pathname)
  );
  const [pendingScrollId, setPendingScrollId] = useState(null);

  const isNotFound = !Object.prototype.hasOwnProperty.call(
    SECTION_ROUTES,
    pathname
  );

  // Sync document title for each route / 404
  useEffect(() => {
    document.title = isNotFound
      ? "404 | Ashirwad Invisible"
      : ROUTE_TITLES[pathname] || "Ashirwad Invisible";
  }, [pathname, isNotFound]);

  // Listen to browser back/forward buttons
  useEffect(() => {
    const onPopState = () => {
      const next = normalizePath(window.location.pathname);
      setPathname(next);
      if (Object.prototype.hasOwnProperty.call(SECTION_ROUTES, next)) {
        setPendingScrollId(SECTION_ROUTES[next] ?? "__top__");
      }
    };

    const onUserScrollIntent = () => cancelScrollAnim();

    window.addEventListener("popstate", onPopState);
    window.addEventListener("wheel", onUserScrollIntent, { passive: true });
    window.addEventListener("touchstart", onUserScrollIntent, { passive: true });

    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("wheel", onUserScrollIntent);
      window.removeEventListener("touchstart", onUserScrollIntent);
      cancelScrollAnim();
    };
  }, []);

  // On every page refresh/load: disable browser scroll restoration and start at the Hero section.
  // Invalid paths (404) are preserved so unknown URLs still render the error page.
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const navEntry = window.performance?.getEntriesByType?.("navigation")?.[0];
    const isReload = navEntry?.type === "reload";
    const initialPath = normalizePath(window.location.pathname);
    const isValidRoute = Object.prototype.hasOwnProperty.call(
      SECTION_ROUTES,
      initialPath
    );

    if (isValidRoute) {
      if (isReload && initialPath !== "/") {
        window.history.replaceState(null, "", "/");
        setPathname("/");
      } else if (window.location.hash) {
        window.history.replaceState(null, "", isReload ? "/" : initialPath);
      }

      window.scrollTo({ top: 0, behavior: "instant" });
      // Guard against late browser scroll restore after layout/images settle
      const frame = window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
      });
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // Perform pending scroll once the target section is mounted
  useEffect(() => {
    if (!pendingScrollId || isNotFound) return;

    const frame = window.requestAnimationFrame(() => {
      smoothScrollToSection(pendingScrollId === "__top__" ? null : pendingScrollId);
      setPendingScrollId(null);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pendingScrollId, isNotFound]);

  const navigate = useCallback((to) => {
    const next = normalizePath(to);
    const wasNotFound = !Object.prototype.hasOwnProperty.call(
      SECTION_ROUTES,
      normalizePath(window.location.pathname)
    );

    if (normalizePath(window.location.pathname) !== next) {
      window.history.pushState(null, "", next);
    }

    setPathname(next);

    if (Object.prototype.hasOwnProperty.call(SECTION_ROUTES, next)) {
      const targetId = SECTION_ROUTES[next];
      if (wasNotFound) {
        // Wait for Home sections to mount before scrolling
        setPendingScrollId(targetId ?? "__top__");
      } else {
        smoothScrollToSection(targetId);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  return { pathname, isNotFound, navigate };
}

/**
 * Scroll-spy hook: automatically tracks which section is currently in view
 * so the sticky header highlights About / Services / Features / Contact as you scroll.
 */
export function useActiveSection(isNotFound) {
  const [activePath, setActivePath] = useState("/");

  useEffect(() => {
    if (isNotFound) {
      setActivePath("");
      return;
    }

    const sections = Object.entries(SECTION_ROUTES)
      .filter(([, id]) => Boolean(id))
      .map(([path, id]) => ({ path, id }));

    let rafId = null;

    const computeActive = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // Highlight Contact when near the bottom of the page
      if (scrollY + viewportHeight >= docHeight - 60) {
        setActivePath("/contact");
        rafId = null;
        return;
      }

      // Probe line just below the sticky header (about 30% down the viewport)
      const probeY = scrollY + Math.max(140, viewportHeight * 0.28);
      let current = "/";

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (probeY >= top) {
          current = section.path;
        }
      }

      setActivePath(current);
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(computeActive);
      }
    };

    computeActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isNotFound]);

  return activePath;
}
