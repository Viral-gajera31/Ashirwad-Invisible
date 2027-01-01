import { COMPARISON } from "../data/siteConfig";
import { Diamond } from "./Icons";

export default function About() {
  return (
    <section className="py-12 sm:py-16 md:py-[72px]" id="about">
      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="reveal-left">
            <p className="mb-3.5 font-display text-xs font-semibold tracking-[0.14em] text-ink/68 uppercase">
              01 / About Us
            </p>
            <h2 className="text-[clamp(1.9rem,3.5vw,2.75rem)]">
              Built for every home, designed to disappear.
            </h2>
          </div>

          <div className="reveal-right reveal-delay-1 flex flex-col gap-4 pt-1.5 text-[1.05rem] leading-[1.72] text-ink/80">
            <p>
              Most of the newly built flats have open balconies without safety
              grills or Regular iron grills keep kids safe, but they block sunlight,
              fresh air, and your outside view.
            </p>
            <p>
              At <strong className="font-semibold text-ink">Ashirwad Invisible</strong>,
              we install strong{" "}
              <strong className="font-semibold text-ink">SS 316 invisible grills</strong>{" "}
              and neat{" "}
              <strong className="font-semibold text-ink">window mosquito nets</strong>{" "}
              &mdash; keeping your family safe and your home looking clean.
            </p>
          </div>
        </div>

        {/* Crisp Problem vs. Solution Strip */}
        <div className="reveal reveal-delay-2 mt-10 md:mt-14">
          <div className="mb-7 flex flex-col gap-4">
            <p className="inline-flex items-center gap-3 font-display text-sm font-semibold tracking-[0.14em] text-ink/68 uppercase md:text-[15px]">
              <Diamond className="h-2.5 w-2.5" />
              The Difference
            </p>
            <h3 className="text-[clamp(1.8rem,3.2vw,2.4rem)]">
              Why invisible grills are different.
            </h3>
          </div>

          <div className="reveal-scale grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            <div className="rounded-2xl bg-ink/[0.035] p-5 sm:p-7 md:p-9">
              <div className="mb-5 inline-flex items-center gap-2.5 font-display text-sm font-bold tracking-[0.04em] text-ink uppercase">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full border-[1.5px] border-ink"
                />
                {COMPARISON.traditional.title}
              </div>
              <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[15px] text-ink/80">
                {COMPARISON.traditional.points.map((point) => (
                  <li key={point} className="relative pl-[22px]">
                    <span className="absolute top-0 left-0 font-semibold text-ink/68">
                      &mdash;
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-cyan/[0.14] p-5 sm:p-7 md:p-9">
              <div className="mb-5 inline-flex items-center gap-2.5 font-display text-sm font-bold tracking-[0.04em] text-ink uppercase">
                <Diamond />
                {COMPARISON.invisible.title}
              </div>
              <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[15px] font-medium text-ink">
                {COMPARISON.invisible.points.map((point) => (
                  <li key={point} className="relative pl-[22px]">
                    <span className="absolute top-0 left-0 font-bold text-ink">
                      &#10003;
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
