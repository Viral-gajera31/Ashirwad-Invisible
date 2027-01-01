import { useCallback, useEffect, useRef, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Features from "./components/Features";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import NotFound from "./components/NotFound";
import WhatsAppFloat from "./components/WhatsAppFloat";
import { useReveal } from "./hooks/useReveal";
import { useActiveSection, useRoute } from "./hooks/useRoute";

export default function App() {
  const { pathname, isNotFound, navigate } = useRoute();
  const activeSection = useActiveSection(isNotFound);
  const [isReady, setIsReady] = useState(false);
  useReveal(isNotFound ? "404" : "home");

  // Dismiss initial HTML preloader only after React + all images/fonts finish loading
  useEffect(() => {
    const loader = document.getElementById("app-loader");
    if (!loader) {
      document.documentElement.classList.remove("is-loading");
      setIsReady(true);
      return;
    }

    let dismissed = false;
    const hideLoader = () => {
      if (dismissed) return;
      dismissed = true;
      document.documentElement.classList.remove("is-loading");
      loader.classList.add("is-hidden");
      setIsReady(true);
      window.setTimeout(() => {
        loader.remove();
      }, 450);
    };

    const MIN_DISPLAY_MS = 1000;
    const elapsed =
      typeof performance !== "undefined" ? performance.now() : 0;
    const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);

    let minTimerId = null;
    const waitForMinTime = new Promise((resolve) => {
      minTimerId = window.setTimeout(resolve, remaining);
    });

    const waitForWindowLoad =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise((resolve) => {
            window.addEventListener("load", resolve, { once: true });
          });

    const waitForFonts =
      document.fonts && document.fonts.ready
        ? document.fonts.ready.catch(() => {})
        : Promise.resolve();

    Promise.all([waitForWindowLoad, waitForFonts, waitForMinTime]).then(() => {
      window.requestAnimationFrame(hideLoader);
    });

    return () => {
      window.clearTimeout(minTimerId);
    };
  }, []);

  const [toastMessage, setToastMessage] = useState("");
  const timerRef = useRef(null);

  const handleCopy = useCallback(async (value) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const temp = document.createElement("input");
      temp.value = value;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
    }

    setToastMessage(`Copied: ${value}`);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setToastMessage("");
    }, 2200);
  }, []);

  return (
    <>
      <Header currentPath={isNotFound ? "" : activeSection} onNavigate={navigate} />
      <main id="main" className="overflow-x-clip">
        {isNotFound ? (
          <NotFound requestedPath={pathname} onNavigate={navigate} />
        ) : (
          <>
            <Hero onNavigate={navigate} isReady={isReady} />
            <About />
            <Services />
            <Features />
            <Contact onCopy={handleCopy} />
          </>
        )}
      </main>
      <Footer onNavigate={navigate} />
      <WhatsAppFloat />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-[78px] bottom-[calc(1.1rem+env(safe-area-inset-bottom))] left-4 z-50 rounded-xl border-l-[3px] border-cyan bg-ink px-4 py-2.5 text-center font-display text-[13px] font-medium text-white md:right-[100px] md:bottom-7 md:left-auto md:px-[18px] md:text-left"
        >
          {toastMessage}
        </div>
      )}
    </>
  );
}
