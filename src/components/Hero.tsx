import Image from "next/image";

export function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-page-margin lg:px-12 py-12 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
              Nigeria &amp; China Trade Bridge • Solar Appliances
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Connecting You to Quality Globally.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              We handle end-to-end procurement and shipping from China for any
              product—and manufacture our flagship 18&quot; Rechargeable Solar
              Fan with Mosquito Repellant for households across Sub-Saharan
              Africa.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href="#flagship"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Explore 18&quot; Solar Fan
            </a>
            <a
              href="#procurement"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Source from China
            </a>
          </div>

          <div className="pt-gutter-md border-t border-light-outline-variant grid grid-cols-3 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg text-light-on-surface">
                Solar + AC
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Dual-power fans
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg text-light-on-surface">
                Any Product
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                China sourcing &amp; shipping
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                1 Year
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Product warranty
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
            <Image
              src="/images/hero-fan.jpg"
              alt="SunnyAxis Global 18-inch Rechargeable Solar Fan with solar panel"
              width={682}
              height={1024}
              priority
              className="w-full aspect-[3/4] object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
