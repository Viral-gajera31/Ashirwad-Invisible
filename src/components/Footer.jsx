import { NAV_LINKS, SITE } from "../data/siteConfig";

export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  const handleLink = (event, path) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-ink/[0.025] py-12 pb-[calc(5.75rem+env(safe-area-inset-bottom))] md:pb-12">
      <div className="mx-auto flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-6 px-4 sm:px-6">
        <div className="flex flex-col gap-2">
          <a
            href="/"
            onClick={(e) => handleLink(e, "/")}
            aria-label="Back to top"
          >
            <img
              src={SITE.logo}
              alt={SITE.brandName}
              width="144"
              height="49"
              className="h-9 w-auto"
            />
          </a>
          <p className="text-[13px] text-ink/68">{SITE.tagline}</p>
        </div>

        <nav
          className="flex flex-wrap gap-x-5 gap-y-3 font-display text-[13px] font-medium text-ink sm:gap-6"
          aria-label="Footer navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLink(e, link.href)}
              className="transition-colors hover:text-ink/68"
            >
              {link.label}
            </a>
          ))}
          <a
            href={SITE.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink/68"
          >
            Instagram &#8599;
          </a>
        </nav>

        <p className="w-full pt-2 text-[13px] text-ink/68">
          &copy; {year} {SITE.brandName}. Surat &amp; Vadodara, Gujarat.
        </p>
      </div>
    </footer>
  );
}
