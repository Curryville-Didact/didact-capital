import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RateLiftCalculator } from "@/components/owner-operators/RateLiftCalculator";

export const metadata: Metadata = {
  title: "Owner-Operators | Didact Capital",
  description:
    "A matching introduction for owner-operators comparing equipment financing and working capital. Financing is subject to funder approval.",
};

const comparisonRows = [
  {
    label: "What it’s for",
    equipment: "Buying a truck or trailer, a down payment, or an upgrade",
    workingCapital: "Fuel, repairs, insurance, permits, or paying a driver",
  },
  {
    label: "What gets reviewed",
    equipment: "The unit itself (year, mileage, condition, price) plus your business",
    workingCapital: "Your bank deposits and cash flow over recent months",
  },
  {
    label: "How it’s tied",
    equipment: "Tied to the equipment, which usually secures it",
    workingCapital: "Not tied to a specific unit",
  },
  {
    label: "Fits when",
    equipment: "You’re adding or replacing a unit",
    workingCapital: "The truck is fine but cash is short between loads",
  },
  {
    label: "Who sets the terms",
    equipment: "The provider decides structure, amount, and cost",
    workingCapital: "The provider decides amount, term, and cost",
  },
];

const lenderCriteria = [
  "Time in business: how long you’ve been operating, and under whose authority",
  "Recent business bank statements: what comes in, what goes out, and how steady it is",
  "MC/DOT number: if you have one",
  "What the money is for: a specific unit, a repair, a renewal",
  "Your overall cash-flow picture: current payments and how much room is left",
  "For equipment: the unit’s year, mileage, and price",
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
              Money for the truck, and money to keep it moving.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sand-100 sm:text-xl">
              You know your cost per mile better than most loan officers ever will. You also know where the gaps hit: a
              repair bill before a load pays, fuel on the card while broker pay is still out, an insurance renewal during
              a slow week. Didact Capital matches owner-operators with financing options for those moments. We don’t lend
              money or make approval decisions. We help you figure out which kind of financing fits, then introduce you
              to providers who work with trucking.
            </p>
          </div>
        </section>

        <section className="bg-white" aria-labelledby="equipment-vs-capital-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
              <h2 id="equipment-vs-capital-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
                Equipment financing vs. working capital
              </h2>
            </div>
            <div className="mt-10 overflow-x-auto">
              <table className="w-full min-w-[40rem] border-collapse text-left text-base">
                <thead>
                  <tr className="border-b border-sand-200">
                    <th className="w-[18%] py-3 pr-4" />
                    <th className="w-[41%] py-3 pr-4 font-serif text-xl font-semibold text-navy-900">Equipment financing</th>
                    <th className="w-[41%] py-3 font-serif text-xl font-semibold text-navy-900">Working capital</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.label} className="border-b border-sand-200 align-top">
                      <th scope="row" className="py-4 pr-4 text-sm font-semibold text-navy-900">
                        {row.label}
                      </th>
                      <td className="py-4 pr-4 leading-relaxed text-mute">{row.equipment}</td>
                      <td className="py-4 leading-relaxed text-mute">{row.workingCapital}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-navy-900">
              If the money buys the truck, look at equipment financing. If the money keeps the truck running, look at
              working capital.
            </p>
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
                Every provider has its own rules, but most start with the same handful of things:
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
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-mute">
              Having these ready makes the first conversation shorter and more useful. A provider’s review is its own
              and does not guarantee an offer.
            </p>
          </div>
        </section>

        <section className="bg-navy-900" aria-labelledby="owner-operators-cta-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-20">
            <h2 id="owner-operators-cta-heading" className="max-w-2xl font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Know your number before you talk to anyone.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-sand-100">
              The Cash Flow Gap Estimator shows roughly how much you’d need to cover the gap. When you’re ready, the
              application picks it up from there.
            </p>
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <a href="/calculator" className="btn-primary">
                Estimate your gap
              </a>
              <a
                href="/apply"
                className="text-base font-semibold text-gold-400 underline decoration-gold-600/60 underline-offset-4 hover:text-gold-100"
              >
                Start the application
              </a>
            </div>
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
