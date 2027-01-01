import { OFFICES, SITE } from "../data/siteConfig";
import { Diamond } from "./Icons";

export default function Contact({ onCopy }) {
  return (
    <section className="py-12 sm:py-16 md:py-[72px]" id="contact">
      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6">
        <div className="reveal mb-8 max-w-[640px] md:mb-11">
          <p className="mb-3.5 font-display text-xs font-semibold tracking-[0.14em] text-ink/68 uppercase">
            04 / Contact
          </p>
          <h2 className="text-[clamp(1.9rem,3.6vw,2.75rem)]">
            Talk directly with our team.
          </h2>
          <p className="mt-4 max-w-[560px] text-[1.05rem] text-ink/80">
            For homeowners, builders, and architects across Surat and Vadodara.
            Call or message us on WhatsApp to discuss your balcony or window
            requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          {/* Direct Contact Panel */}
          <div className="reveal-left flex h-full min-w-0 flex-col rounded-2xl bg-ink/[0.03] p-4 sm:p-6 md:p-9">
            <div className="flex flex-1 flex-col justify-between gap-4 sm:gap-6">
              <div className="flex flex-1 min-w-0 flex-col justify-center gap-3 rounded-xl bg-white p-4 sm:p-5">
                <span className="font-display text-[11px] font-semibold tracking-[0.14em] text-ink/68 uppercase">
                  Phone &amp; WhatsApp
                </span>
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={SITE.primaryPhone.tel}
                      className="border-b border-transparent font-display text-[1.02rem] font-semibold text-ink whitespace-nowrap transition-colors hover:border-cyan sm:text-[1.15rem]"
                    >
                      {SITE.primaryPhone.display}
                    </a>
                    <button
                      type="button"
                      onClick={() => onCopy(SITE.primaryPhone.display)}
                      aria-label="Copy primary phone number"
                      className="btn-fx rounded-lg bg-ink/[0.07] px-3 py-1 font-display text-[11px] font-semibold tracking-[0.06em] text-ink uppercase hover:bg-ink hover:text-white"
                    >
                      Copy
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={SITE.secondaryPhone.tel}
                      className="border-b border-transparent font-display text-[1.02rem] font-semibold text-ink whitespace-nowrap transition-colors hover:border-cyan sm:text-[1.15rem]"
                    >
                      {SITE.secondaryPhone.display}
                    </a>
                    <button
                      type="button"
                      onClick={() => onCopy(SITE.secondaryPhone.display)}
                      aria-label="Copy secondary phone number"
                      className="btn-fx rounded-lg bg-ink/[0.07] px-3 py-1 font-display text-[11px] font-semibold tracking-[0.06em] text-ink uppercase hover:bg-ink hover:text-white"
                    >
                      Copy
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 min-w-0 flex-col justify-center gap-2.5 rounded-xl bg-white p-4 sm:p-5">
                <span className="font-display text-[11px] font-semibold tracking-[0.14em] text-ink/68 uppercase">
                  Email
                </span>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${SITE.email}`}
                    className="min-w-0 break-all border-b border-transparent font-display text-[0.98rem] font-semibold text-ink transition-colors hover:border-cyan sm:text-[1.15rem]"
                  >
                    {SITE.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => onCopy(SITE.email)}
                    aria-label="Copy email address"
                    className="btn-fx shrink-0 rounded-lg bg-ink/[0.07] px-3 py-1 font-display text-[11px] font-semibold tracking-[0.06em] text-ink uppercase hover:bg-ink hover:text-white"
                  >
                    Copy
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Offices Column */}
          <div className="reveal-right reveal-delay-1 flex h-full min-w-0 flex-col gap-4 sm:gap-6">
            {OFFICES.map((office) => (
              <div
                key={office.city}
                className="flex flex-1 flex-col rounded-2xl bg-ink/[0.03] p-5 transition-colors duration-200 hover:bg-cyan/[0.08] sm:p-6 md:p-8"
              >
                <div className="mb-3.5 flex items-center gap-3">
                  <Diamond />
                  <h3 className="text-[1.25rem]">{office.city}</h3>
                </div>
                <address className="mb-5 text-[15px] leading-[1.7] text-ink/80">
                  {office.lines.map((line, i) => (
                    <span key={line}>
                      {line}
                      {i < office.lines.length - 1 && <br />}
                    </span>
                  ))}
                </address>
                <a
                  href={office.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-2 self-start border-b-[1.5px] border-cyan pb-1 font-display text-sm font-semibold text-ink transition-all duration-200 hover:gap-3.5 hover:border-ink"
                >
                  <span>Open in Google Maps</span>
                  <span aria-hidden="true">&#8599;</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
