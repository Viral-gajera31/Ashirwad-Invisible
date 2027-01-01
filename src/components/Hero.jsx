import { SITE, STATS } from "../data/siteConfig";
import { PhoneIcon } from "./Icons";
import RollingNumber from "./RollingNumber";

export default function Hero({ onNavigate, isReady }) {
  return (
    <section className="pt-5 sm:pt-9 md:pt-12">
      <div className="mx-auto grid w-full max-w-[1160px] grid-cols-1 items-stretch gap-6 px-4 pb-8 sm:gap-10 sm:px-6 sm:pb-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:pb-14">
        <div className="reveal flex min-w-0 flex-col justify-between">
          <div>
            <h1 className="font-display text-[clamp(1.9rem,4.9vw,3.95rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink sm:leading-[1.06]">
              Safety without compromising the{" "}
              <span className="accent-underline">view.</span>
            </h1>

            <p className="mt-4 max-w-[500px] text-[0.96rem] leading-[1.62] text-ink/80 sm:mt-6 sm:text-[1.08rem] sm:leading-[1.7]">
              High-tensile <strong className="font-semibold text-ink">SS 316 invisible grills</strong>{" "}
              for balconies and sleek{" "}
              <strong className="font-semibold text-ink">window mosquito nets</strong>{" "}
              &mdash; built for every flat and home that values open sightlines
              and everyday family safety.
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3.5">
            <a
              href={SITE.primaryPhone.tel}
              className="btn-fx inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-ink px-5 font-display text-sm font-semibold tracking-[0.01em] text-white whitespace-nowrap hover:bg-cyan hover:text-ink sm:w-auto sm:px-6"
            >
              <PhoneIcon />
              <span>Call {SITE.primaryPhone.display}</span>
            </a>

            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/services");
              }}
              className="btn-fx inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-ink/20 bg-white px-5 font-display text-sm font-semibold tracking-[0.01em] text-ink whitespace-nowrap hover:border-cyan hover:bg-cyan hover:text-ink sm:w-auto sm:px-6"
            >
              <span>View Services</span>
              <span aria-hidden="true">&darr;</span>
            </a>
          </div>
        </div>

        <figure className="reveal m-0 flex">
          <div className="group aspect-[16/10] w-full overflow-hidden rounded-2xl bg-ink/[0.035] sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[360px]">
            <img
              src="/assets/hero-showcase.jpg"
              alt="Apartment balcony fitted with sleek vertical SS 316 invisible grill cables preserving an unobstructed green city view"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />
          </div>
        </figure>
      </div>

      {/* Trust Metrics Strip (no full-width lines, clean rounded cards) */}
      <div className="mx-auto w-full max-w-[1160px] px-4 pb-4 sm:px-6">
        <div className="reveal-stagger grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex min-w-0 flex-col gap-1 rounded-2xl bg-ink/[0.035] px-4 py-5 transition-colors duration-200 hover:bg-cyan/[0.1] sm:px-6 sm:py-6"
            >
              <strong className="font-display text-[clamp(1.3rem,2.6vw,2rem)] leading-[1.15] font-bold text-ink">
                <RollingNumber value={stat.value} ready={isReady} />
              </strong>
              <span className="text-[12px] text-ink/68 sm:text-[13px]">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
