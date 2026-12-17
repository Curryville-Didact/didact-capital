import Image from "next/image";

export function Industries() {
  return (
    <section id="industries" className="scroll-mt-24 bg-white" aria-labelledby="industries-heading">
      <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-600">Industries</p>
          <h2
            id="industries-heading"
            className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl"
          >
            Built around how these businesses get paid
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-mute">
            Other established businesses can still apply. Construction and trucking are where we
            spend most of our time.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className="relative overflow-hidden rounded-xl border border-sand-200 bg-white transition duration-200 ease-out hover:z-10 hover:-translate-y-0.5 hover:border-gold-500 hover:shadow-[0_14px_32px_-18px_rgba(7,19,34,0.55)] motion-reduce:transition-none">
            <div className="flex items-center gap-4 border-b border-sand-200 bg-navy-900 px-6 py-5 text-white">
              <ConstructionMark />
              <h3 className="font-serif text-2xl font-semibold">Construction</h3>
            </div>
            <div className="relative aspect-[16/9] bg-navy-950">
              <Image
                src="/images/construction-night.jpg"
                alt="Construction crew and excavator working on a job site at night"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="px-6 py-6">
              <p className="text-base leading-relaxed text-mute">
                General contractors, specialty trades, and equipment-heavy operators who need capital
                for materials, mobilization, or machinery between draws.
              </p>
              <ul className="mt-5 space-y-2 text-sm font-semibold text-navy-900">
                <li>General contractors</li>
                <li>Specialty trades</li>
                <li>Equipment-heavy operators</li>
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-mute">
                Most common uses: Materials, mobilization, crew payroll between draws
              </p>
            </div>
          </article>

          <div>
            <article className="relative overflow-hidden rounded-xl border border-sand-200 bg-white transition duration-200 ease-out hover:z-10 hover:-translate-y-0.5 hover:border-gold-500 hover:shadow-[0_14px_32px_-18px_rgba(7,19,34,0.55)] motion-reduce:transition-none">
              <div className="flex items-center gap-4 border-b border-sand-200 bg-navy-900 px-6 py-5 text-white">
                <FleetMark />
                <h3 className="font-serif text-2xl font-semibold">Trucking &amp; Fleet</h3>
              </div>
              <div className="relative aspect-[16/9] bg-navy-950">
                <Image
                  src="/images/fleet-night.jpg"
                  alt="Small fleet of modern semi trucks parked in a yard at night"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="px-6 py-6">
                <p className="text-base leading-relaxed text-mute">
                  You run on thin margins and long waits. Fuel goes on the card today. The shop wants paid before the
                  truck rolls. Insurance renews whether freight is moving or not, and broker pay can take weeks.
                  Financing can cover the space between what you’ve earned and what you’ve been paid.
                </p>
                <h4 className="mt-5 text-sm font-semibold text-navy-900">Who it’s for</h4>
                <ul className="mt-2 space-y-2 text-sm font-semibold text-navy-900">
                  <li>Owner-operators running under their own authority</li>
                  <li>Small and mid-size fleets</li>
                  <li>Equipment financing or working capital, depending on what the money is for</li>
                </ul>
                <h4 className="mt-5 text-sm font-semibold text-navy-900">Common uses</h4>
                <ul className="mt-2 space-y-2 text-sm leading-relaxed text-mute">
                  <li>Down payment on a truck or trailer</li>
                  <li>Repairs that get a unit back on the road</li>
                  <li>Fuel while you wait on broker or shipper pay</li>
                  <li>Insurance renewals and down payments</li>
                  <li>Tires, brakes, and other upkeep</li>
                  <li>Permits, plates, and registration</li>
                </ul>
              </div>
            </article>
            <p className="mt-3 text-sm leading-relaxed text-mute">
              Got a unit sitting, or an upgrade on the list? Run your numbers first, then decide.
            </p>
            <div className="mt-3 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <a href="/calculator" className="btn-primary">
                Estimate your gap
              </a>
              <a
                href="/apply"
                className="text-sm font-semibold text-navy-900 underline decoration-gold-600/60 underline-offset-4 hover:text-gold-700"
              >
                Or start the application
              </a>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-mute">
              Financing subject to funder or lender approval. Didact Capital is a matching service, not a
              lender. Terms vary.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

function ConstructionMark() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8 text-gold-400" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 26h20M9 26V14l7-6 7 6v12" />
      <path strokeLinecap="round" d="M14 26v-6h4v6" />
    </svg>
  );
}

function FleetMark() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8 text-gold-400" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.6">
      <path strokeLinejoin="round" d="M4 19V12h12v7M16 15h6l4 4v4H16" />
      <circle cx="9" cy="22" r="2.2" />
      <circle cx="22" cy="22" r="2.2" />
      <path strokeLinecap="round" d="M11.2 22h8.6M4 19h12" />
    </svg>
  );
}
