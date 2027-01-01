import { SERVICES, buildWhatsAppUrl } from "../data/siteConfig";

export default function Services() {
  return (
    <section className="py-12 sm:py-16 md:py-[72px]" id="services">
      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6">
        <div className="reveal mb-8 max-w-[640px] md:mb-11">
          <p className="mb-3.5 font-display text-xs font-semibold tracking-[0.14em] text-ink/68 uppercase">
            02 / Services
          </p>
          <h2 className="text-[clamp(1.9rem,3.6vw,2.75rem)]">
            Focused safety solutions for your home.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {SERVICES.map((service, index) => (
            <article
              key={service.id}
              className={`reveal-scale group flex flex-col overflow-hidden rounded-2xl bg-ink/[0.03] transition-colors duration-200 hover:bg-ink/[0.05] ${
                index === 1 ? "reveal-delay-1" : ""
              }`}
            >
              <div className="aspect-[16/10] overflow-hidden bg-ink/[0.05]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full object-cover transition-transform duration-700 ease-out ${service.imageClass}`}
                />
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6 md:p-8">
                <div className="mb-3.5 flex items-center justify-between font-display text-xs font-semibold tracking-[0.12em] uppercase">
                  <span className="font-bold text-cyan">{service.number}</span>
                  <span className="text-ink/68">{service.tag}</span>
                </div>

                <h3 className="mb-3 text-[1.35rem] sm:text-[1.55rem]">{service.title}</h3>

                <p className="text-[15px] leading-[1.7] text-ink/80">
                  {service.description}
                </p>

                <dl className="mt-6 mb-7 grid grid-cols-1 gap-2.5 p-0 min-[380px]:grid-cols-2 sm:mt-[26px] sm:gap-3">
                  {service.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="min-w-0 rounded-xl bg-white px-3.5 py-2.5 sm:px-4 sm:py-3"
                    >
                      <dt className="font-display text-[11px] tracking-[0.1em] text-ink/68 uppercase">
                        {spec.label}
                      </dt>
                      <dd className="mt-0.5 font-display text-sm font-semibold text-ink">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <a
                  href={buildWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-fx group/btn mt-auto inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-ink px-6 font-display text-sm font-semibold tracking-[0.01em] text-white hover:bg-cyan hover:text-ink sm:w-auto sm:self-center"
                >
                  <span>{service.ctaLabel}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-[420ms] ease-out group-hover/btn:translate-x-1"
                  >
                    &rarr;
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
