import { useEffect, useState } from "react";
import { NAV_LINKS, SITE } from "../data/siteConfig";

export default function Header({ currentPath, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLink = (event, path) => {
    event.preventDefault();
    setMenuOpen(false);
    onNavigate(path);
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Lock background scroll while mobile drawer is open for a native-app feel
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  return (
    <>
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm" id="top">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[200] focus:bg-ink focus:px-4 focus:py-2.5 focus:text-sm focus:text-white"
      >
        Skip to main content
      </a>

      <div className="relative z-20 mx-auto flex h-[64px] w-full max-w-[1160px] items-center justify-between gap-4 px-4 sm:px-6 md:h-[76px]">
        <a
          href="/"
          onClick={(e) => handleLink(e, "/")}
          aria-label={`${SITE.brandName} Home`}
          className="inline-flex shrink-0 items-center"
        >
          <img
            src={SITE.logo}
            alt={SITE.brandName}
            width="168"
            height="57"
            className="h-9 w-auto md:h-11"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = currentPath === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLink(e, link.href)}
                aria-current={isActive ? "page" : undefined}
                className="group relative py-1.5 font-display text-sm font-medium text-ink"
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-cyan transition-all duration-200 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-xl bg-ink/[0.05] transition-transform duration-150 active:scale-95 md:hidden"
          >
            <span
              className={`block h-[1.5px] w-[18px] bg-ink transition-transform duration-200 ${
                menuOpen ? "translate-y-[3.25px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-[18px] bg-ink transition-transform duration-200 ${
                menuOpen ? "-translate-y-[3.25px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      <div className="scroll-progress-bar z-30" aria-hidden="true" />
    </header>

      {/* Dimmed backdrop — rendered outside header so backdrop-blur never clips fixed overlay */}
      {menuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 top-[64px] z-40 bg-ink/25 backdrop-blur-[2px] md:hidden"
          />
          <div
            id="mobile-menu"
            className="fixed inset-x-0 top-[64px] z-50 max-h-[calc(100dvh-64px)] overflow-y-auto rounded-b-2xl bg-white md:hidden"
          >
            <div className="mx-auto flex max-w-[1160px] flex-col gap-1 px-4 pt-2 pb-6 sm:px-6">
              {NAV_LINKS.map((link) => {
                const isActive = currentPath === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleLink(e, link.href)}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded-xl px-3.5 py-3 font-display text-[17px] font-medium text-ink transition-colors active:bg-ink/[0.08] ${
                      isActive ? "bg-cyan/[0.14]" : "hover:bg-ink/[0.04]"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="flex flex-wrap gap-x-5 gap-y-2 px-3.5 pt-4 font-display text-sm font-semibold text-ink">
                <a href={SITE.primaryPhone.tel} className="whitespace-nowrap">
                  {SITE.primaryPhone.display}
                </a>
                <a href={SITE.secondaryPhone.tel} className="whitespace-nowrap">
                  {SITE.secondaryPhone.display}
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
