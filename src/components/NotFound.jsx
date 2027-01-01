import { NAV_LINKS, SITE } from "../data/siteConfig";
import { Diamond, PhoneIcon } from "./Icons";

export default function NotFound({ requestedPath, onNavigate }) {
  const handleLink = (event, path) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <section className="flex min-h-[calc(100vh-190px)] items-center py-20 md:py-28">
      <div className="mx-auto w-full max-w-[760px] px-4 text-center sm:px-6">
        <div className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-cyan/[0.14] px-4 py-1.5 font-display text-xs font-semibold tracking-[0.14em] text-ink uppercase">
          <Diamond />
          <span>Error 404</span>
        </div>

        <p
          aria-hidden="true"
          className="font-display text-[clamp(4.5rem,14vw,8.5rem)] leading-none font-bold tracking-[-0.04em] text-ink"
        >
          4<span className="text-cyan">0</span>4
        </p>

        <h1 className="mt-4 text-[clamp(1.75rem,3.6vw,2.5rem)]">
          This page could not be found.
        </h1>

        <p className="mx-auto mt-4 max-w-[480px] text-[1.02rem] leading-[1.7] text-ink/80">
          The link you opened doesn&rsquo;t exist or may have been typed
          incorrectly. You can go back to the home page or jump straight to a
          section below.
        </p>

        {requestedPath && (
          <p className="mt-5 inline-flex max-w-full items-center gap-2 rounded-xl bg-ink/[0.04] px-4 py-2 font-mono text-[13px] text-ink/80">
            <span className="font-display font-semibold text-ink/68">Path:</span>
            <span className="truncate">{requestedPath}</span>
          </p>
        )}

        <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
          <a
            href="/"
            onClick={(e) => handleLink(e, "/")}
            className="btn-fx inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-ink px-7 font-display text-sm font-semibold text-white hover:bg-cyan hover:text-ink sm:w-auto"
          >
            <span>&larr;</span>
            <span>Back to Home</span>
          </a>

          <a
            href={SITE.primaryPhone.tel}
            className="btn-fx inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-ink/20 bg-white px-6 font-display text-sm font-semibold text-ink hover:border-cyan hover:bg-cyan hover:text-ink sm:w-auto"
          >
            <PhoneIcon />
            <span>Call {SITE.primaryPhone.short}</span>
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {NAV_LINKS.filter((link) => link.href !== "/").map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLink(e, link.href)}
              className="btn-fx rounded-xl bg-ink/[0.035] px-4 py-2 font-display text-sm font-medium text-ink hover:bg-ink hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
