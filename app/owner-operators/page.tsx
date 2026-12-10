import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RateLiftCalculator } from "@/components/owner-operators/RateLiftCalculator";

export const metadata: Metadata = {
  title: "Owner-Operators | Didact Capital",
  description:
    "A matching introduction for owner-operators comparing equipment financing and working capital. Financing is subject to funder approval.",
};

const lenderCriteria = [
  "Time in business",
  "Recent business bank statements",
  "MC/DOT number if applicable",
  "How the funds will be used",
  "Overall cash-flow picture",
];

export default function OwnerOperatorsPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="bg-navy-900 text-white" aria-labelledby="owner-operators-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-400">Owner-operators</p>
            <h1
              id="owner-operators-heading"
              className="mt-4 max-w-3xl font-serif text-[2rem] font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl"
            >
              Owner-operators and stronger freight rates
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sand-100 sm:text-xl">
              Freight rates have firmed in some lanes as capacity tightens. Financing can help cover equipment, repairs,
              fuel, or insurance gaps so you can plan around downtime.
            </p>
          </div>
        </section>

        <section className="bg-sand-50" aria-labelledby="owner-operators-intro-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-3xl">
              <h2 id="owner-operators-intro-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
                A matching service, not a lender
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-mute">
                Didact Capital introduces owner-operators to third-party capital providers. We do not lend the money, set
                the price, or decide the approval. A funder or lender reviews your numbers and decides whether an option
                is available.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white" aria-labelledby="equipment-vs-capital-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
              <h2 id="equipment-vs-capital-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
                Equipment financing vs. working capital
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-mute">
                These are different requests. Neither one is a rate promise, and neither one means a provider will
                approve the file.
              </p>
            </div>
            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              <article className="rounded-xl border border-sand-200 bg-white p-6">
                <h3 className="font-serif text-2xl font-semibold text-navy-900">Equipment leasing or financing</h3>
                <p className="mt-3 text-base leading-relaxed text-mute">
                  Used when the request is a truck or trailer down payment or an upgrade. The equipment is part of what
                  the provider reviews. The provider decides the structure, the amount, and whether the unit fits their
                  program.
                </p>
              </article>
              <article className="rounded-xl border border-sand-200 bg-white p-6">
                <h3 className="font-serif text-2xl font-semibold text-navy-900">Short-term working capital</h3>
                <p className="mt-3 text-base leading-relaxed text-mute">
                  Used for operating gaps such as fuel, repairs, and insurance. It is cash for those costs, not a quote
                  on a truck. The provider decides the amount, the term, and the cost.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-sand-50" aria-labelledby="rate-lift-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <RateLiftCalculator />
          </div>
        </section>

        <section className="bg-white" aria-labelledby="lender-criteria-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
              <h2 id="lender-criteria-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
                What lenders typically look at
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-mute">
                A provider’s review is their own. These are the items they commonly ask for. They do not guarantee an
                offer.
              </p>
            </div>
            <ul className="mt-8 max-w-2xl space-y-3 text-base font-semibold text-navy-900">
              {lenderCriteria.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-navy-900" aria-labelledby="owner-operators-cta-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-20">
            <h2 id="owner-operators-cta-heading" className="max-w-2xl font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              See what financing options fit your numbers.{" "}
              <a href="/apply" className="underline decoration-gold-400 underline-offset-4 hover:text-gold-100">
                Start with the application.
              </a>
            </h2>
            <a href="/apply" className="btn-primary mt-8">
              Start with the application
            </a>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-sand-200">
              Financing subject to funder or lender approval. Didact Capital is a matching service, not a lender. Terms
              vary.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
