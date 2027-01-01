import { FEATURES } from "../data/siteConfig";
import { FeatureIcon } from "./Icons";

export default function Features() {
  return (
    <section className="py-12 sm:py-16 md:py-[72px]" id="features">
      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6">
        <div className="reveal mb-8 max-w-[640px] md:mb-11">
          <p className="mb-3.5 font-display text-xs font-semibold tracking-[0.14em] text-ink/68 uppercase">
            03 / Key Features
          </p>
          <h2 className="text-[clamp(1.9rem,3.6vw,2.75rem)]">
            Engineered for safety, built for clarity.
          </h2>
        </div>

        <div className="reveal-stagger reveal-pop grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="min-w-0">
              <div className="feature-card h-full rounded-2xl bg-ink/[0.03] px-3.5 py-4 sm:px-6 sm:py-7">
                <span
                  aria-hidden="true"
                  className="feature-card-icon mb-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-cyan text-ink sm:mb-5 sm:h-11 sm:w-11"
                >
                  <FeatureIcon name={feature.icon} />
                </span>
                <h3 className="mb-1.5 text-[0.94rem] leading-[1.22] break-words sm:mb-2 sm:text-[1.05rem]">
                  {feature.title}
                </h3>
                <p className="text-[12.5px] leading-[1.5] text-ink/68 sm:text-sm sm:leading-[1.6]">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
