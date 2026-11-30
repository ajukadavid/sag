const steps = [
  {
    label: "STEP 1 • SHARE SPECS",
    body: "Send us your product list, photos, target price, or factory links.",
  },
  {
    label: "STEP 2 • SOURCING & QC",
    body: "Our Hangzhou team verifies factories, negotiates pricing, and inspects goods.",
  },
  {
    label: "STEP 3 • AIR OR SEA FREIGHT",
    body: "Consolidated air cargo or container shipping with full export documentation.",
  },
  {
    label: "STEP 4 • LAGOS DELIVERY",
    body: "Customs clearance and pickup or onward dispatch from our Lagos hub.",
  },
] as const;

export function Sourcing() {
  return (
    <section
      id="sourcing"
      className="max-w-7xl mx-auto px-page-margin lg:px-12 py-16 lg:py-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
              Global Sourcing &amp; Freight
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Procure and ship any product from China
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Beyond our solar fans, SunnyAxis Global acts as your on-the-ground
              sourcing and shipping partner in China. Whether you need
              electronics, home appliances, retail stock, or custom factory
              orders, we handle supplier verification, inspection, and delivery
              to Nigeria.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {steps.map((step) => (
              <div
                key={step.label}
                className="p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs"
              >
                <span className="font-mono text-mono-sm text-light-primary">
                  {step.label}
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  {step.body}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <article className="flex flex-col justify-between p-gutter-lg lg:p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <header className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-light-secondary">
                  HANGZHOU → LAGOS
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Direct China Procurement Desk
                </h3>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Built for Nigerian retailers, wholesalers, and businesses
                importing directly from Chinese manufacturers without middleman
                markups or quality surprises.
              </p>

              <div className="grid grid-cols-3 gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-title-lg text-light-on-surface">
                    100%
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Factory QC checked
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-title-lg text-light-on-surface">
                    Air &amp; Sea
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Flexible shipping
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-title-lg text-light-primary">
                    24 hrs
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Quote turnaround
                  </span>
                </div>
              </div>
            </div>
            <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-md">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Registered in Nigeria &amp; China
              </span>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
              >
                Start sourcing
              </a>
            </footer>
          </article>
        </div>
      </div>
    </section>
  );
}
