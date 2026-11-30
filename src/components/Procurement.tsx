import Image from "next/image";

export function Procurement() {
  return (
    <section
      id="procurement"
      className="bg-light-primary-container text-light-on-primary py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-page-margin lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-5">
          <div className="rounded-xl overflow-hidden border border-light-on-primary-container bg-light-surface-container-lowest">
            <Image
              src="/images/asset-02.png"
              alt="SunnyAxis Global representative in branded shirt next to the 18-inch solar fan"
              width={900}
              height={1200}
              className="w-full aspect-[3/4] object-cover object-top"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-on-primary">
              China Procurement &amp; Shipping
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-primary text-balance">
              Sourced in Hangzhou. Delivered to Lagos.
            </h2>
            <p className="font-body text-body-lg text-light-on-primary max-w-prose text-pretty">
              As a registered, tax-compliant Nigerian enterprise with active
              operations in Lagos and Hangzhou, China, we procure and ship any
              product for businesses, distributors, and NGOs—maintaining strict
              factory quality control at affordable pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg pt-gutter-md border-t border-light-on-primary-container">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-light-on-primary">
                Manufacturing &amp; QC
              </h3>
              <p className="font-body text-body-md text-light-on-primary">
                Direct factory sourcing in Hangzhou with rigorous inspection and
                export packaging.
              </p>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-light-on-primary">
                Freight &amp; Lagos Hub
              </h3>
              <p className="font-body text-body-md text-light-on-primary">
                Seamless shipping to our Lagos warehouse for retail and wholesale
                fulfillment.
              </p>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-light-on-primary">
                Local After-Sales
              </h3>
              <p className="font-body text-body-md text-light-on-primary">
                Dedicated technical support and warranty maintenance handled
                locally in Nigeria.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
