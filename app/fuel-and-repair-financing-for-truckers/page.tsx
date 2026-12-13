import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

const faqs = [
  {
    question: "Can I get funding just for fuel or a breakdown?",
    answer:
      "Fuel and a shop bill are common reasons owners ask, and they are different from buying a truck. Name which one you need. A provider may consider a short-term operating need and not an equipment purchase, or the reverse. Didact does not approve the request.",
  },
  {
    question: "How fast does this move?",
    answer:
      "Didact reviews what you send and looks for a fit. How soon any money arrives depends on the capital provider and how complete the file is. We do not guarantee a funding timeline.",
  },
  {
    question: "What do lenders look at for repairs?",
    answer:
      "A provider typically looks at time in business, recent business bank statements, the MC and DOT numbers, and whether the money is for a repair, fuel, or an equipment down payment. The shop invoice helps explain the use. It does not replace the bank statements. Approval is the provider’s decision.",
  },
  {
    question: "Does this work with a new authority?",
    answer:
      "A new authority can ask. The file is thinner because fewer settlements have hit the account, so what the money is for and whether the loads are real matter more. A short time in business does not automatically end a conversation, and it does not guarantee one.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export const metadata: Metadata = {
  title: "Fuel and Repair Financing for Truckers and Owner-Operators | Didact Capital",
  description:
    "Fuel, breakdowns, and maintenance due before a broker pays: a numeric example, what reviewers check, and a short estimator for the cash gap.",
};

export default function FuelAndRepairFinancingPage() {
  return (
    <>
      <Header />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <section className="bg-navy-900 text-white" aria-labelledby="fuel-repair-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-400">Fuel and repair financing</p>
            <h1
              id="fuel-repair-heading"
              className="mt-4 max-w-3xl font-serif text-[2rem] font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl"
            >
              Fuel and Repair Financing for Truckers When Cash Is Tied Up in Loads
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sand-100 sm:text-xl">
              The pump and the shop want payment this week. The broker or shipper often pays in 30 to 45 days.
            </p>
          </div>
        </section>

        <article className="bg-white">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-navy-900">Fuel and repairs do not wait on the settlement</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink">
              <p>
                An owner-operator or a small fleet spends cash to move a load, then waits to be paid for moving it. Diesel hits the fuel card as the miles are run. A repair is due when the truck is in the bay, or on the shoulder. The freight bill is a receivable until the broker or shipper pays, often on terms of 30 days and sometimes closer to 45. That gap between money out and money in is the ordinary cash problem behind fuel and repair financing.
              </p>
              <p>
                It is a timing mismatch, not a judgment that the lane was a bad idea. The load can be delivered, the rate confirmation can be solid, and the operating account can still be short because the costs landed first. Working capital for this purpose is cash used to cover those operating costs during the wait. It is different from buying a truck. A truck or trailer purchase is equipment financing. Fuel, a roadside repair, tires, and a preventive-maintenance invoice are operating costs. A reviewer treats them as different requests.
              </p>
              <p>
                One illustration: a two-truck fleet runs about 2,200 miles in a week. At a rough 6.5 miles per gallon and $4.10 a gallon, fuel is about $1,400 per truck, or about $2,800 for the week. One truck throws a code and the shop wants $2,400 before it leaves. The loads that burned that fuel are on 35-day broker terms. About $5,200 is due now. The freight bills are still receivables. The figures are an example of the gap, not a quote and not a funding amount.
              </p>
            </div>

            <h2 className="mt-12 font-serif text-3xl font-semibold tracking-tight text-navy-900">Situations that make the gap show up</h2>
            <h3 className="mt-8 font-serif text-2xl font-semibold text-navy-900">An unexpected breakdown</h3>
            <div className="mt-4 space-y-5 text-base leading-relaxed text-ink">
              <p>
                A turbo, an aftertreatment repair, a set of tires, or a roadside call can cost more than a week of take-home pay. The truck is not earning while it sits. The shop wants a deposit or payment on completion. If that invoice is what puts the unit back under a load, owners look for cash that covers the bill without leaving the truck parked for lack of parts.
              </p>
              <p>
                The breakdown stacks on the normal pay delay. The load already delivered may still be unpaid, and the truck that would have taken the next load is in the bay.
              </p>
            </div>

            <h3 className="mt-8 font-serif text-2xl font-semibold text-navy-900">A fuel spike</h3>
            <div className="mt-4 space-y-5 text-base leading-relaxed text-ink">
              <p>
                A rate confirmation is priced on the fuel the owner expected. The card bills the fuel the truck actually bought. When the pump moves up in a week, the linehaul usually does not move with it unless a fuel surcharge is in the rate and actually gets paid. The extra cents per gallon come out of the operating account now. The settlement that might have absorbed them is still weeks out.
              </p>
            </div>

            <h3 className="mt-8 font-serif text-2xl font-semibold text-navy-900">Maintenance that was put off</h3>
            <div className="mt-4 space-y-5 text-base leading-relaxed text-ink">
              <p>
                Skipping a service to make it to the next settlement is common, and it is how a planned maintenance bill becomes a breakdown. An oil service and a set of brakes on the owner’s schedule cost less than the same work plus towing, a missed pickup, and a truck that sits. Deferred maintenance does not remove the cost. It moves the cost to a worse week.
              </p>
              <p>
                The shop date can be this Thursday while the settlement that would pay for it is next month.
              </p>
            </div>

            <h3 className="mt-8 font-serif text-2xl font-semibold text-navy-900">A new authority</h3>
            <div className="mt-4 space-y-5 text-base leading-relaxed text-ink">
              <p>
                A new MC number does not come with settled freight bills. The first loads still have to be fueled and the truck still has to be kept running before a broker has paid the company even once. Insurance, plates, and the first fuel card deposit land early. The first settlement does not. A short time in business makes the bank history thinner. It does not, by itself, end a conversation, and it does not guarantee one.
              </p>
            </div>

            <h2 className="mt-12 font-serif text-3xl font-semibold tracking-tight text-navy-900">What owners typically do</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink">
              <p>
                Most owner-operators start with the tools already on the truck. A fuel card bills diesel on the card’s own terms. Broker quick pay shortens one freight bill and usually takes a fee out of the linehaul. Freight factoring advances part of an unpaid bill. The factor sets the advance, the fee, and which brokers they will take.
              </p>
              <p>
                Those tools are aimed at a bill or at the fuel account. They are a poor fit when the need is a shop invoice that is not tied to one load, or when several weeks of fuel and a repair have stacked up together. Some owners then look at working capital against the business rather than against a single invoice. The provider decides which of those fits. Didact Capital does not factor freight, does not issue fuel cards, and does not set the fee.
              </p>
              <p>
                A useful step before any of that is to name what the money has to do this month. Fuel for loads already booked is one use. A repair to put a unit back on the road is another. A down payment on a replacement truck is a third, and it is usually equipment financing. Mixing them in one request makes the file harder to read. The broader picture of that wait, beyond fuel and the shop, is in{" "}
                <a href="/working-capital-for-truckers" className="font-semibold text-navy-800 underline decoration-gold-500/70 underline-offset-4">
                  working capital for truckers
                </a>
                .
              </p>
              <p>
                Read the agreement for what is pledged, for recourse, and for what happens if a broker short-pays. Those terms come from the provider, not from a matching service.
              </p>
            </div>

            <h2 className="mt-12 font-serif text-3xl font-semibold tracking-tight text-navy-900">What lenders and funders actually review</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink">
              <p>
                There is no single score Didact requires, and there is no approval we can promise. A capital provider that considers short-term trucking needs typically looks at a handful of plain items.
              </p>
              <p>
                Time in business shows how the account behaves across slow weeks. Recent business bank statements matter more than one large deposit. Reviewers look at settlement deposits, fuel-card withdrawals, shop payments, overdrafts, and the balance that remains between deposits.
              </p>
              <p>
                The MC number and the DOT number identify the carrier. They are not a credit decision. How the funds will be used matters because fuel, a repair, and an equipment down payment are not the same request. Credit may be part of the review. For many trucking files it is read alongside the deposits, not instead of them.
              </p>
              <p>
                Approval, the amount, the fee, and the timing are the provider’s decision. Any cost disclosure a funder is required to give you should come from that funder. Didact Capital introduces owners to third-party capital providers. It does not fund the repair and it does not quote a rate.
              </p>
              <p>
                If you want to size the gap before a full application, start with the costs due before the oldest open freight bill pays, then subtract cash already in the operating account. Unpaid settlements are not cash yet. A longer explanation of that arithmetic is in{" "}
                <a href="/how-much-working-capital-do-i-need" className="font-semibold text-navy-800 underline decoration-gold-500/70 underline-offset-4">
                  how much working capital a business actually needs
                </a>
                . The same kind of wait on a job site, with draws and retainage instead of broker pay, is covered in{" "}
                <a href="/construction-cash-flow-financing" className="font-semibold text-navy-800 underline decoration-gold-500/70 underline-offset-4">
                  construction cash flow financing
                </a>
                . The estimator on this site asks for the business type, time in business, whether the pressure is fuel, repairs, or slow pay, and a rough amount. It does not approve anything.
              </p>
            </div>
          </div>
        </article>

        <section className="bg-sand-50" aria-labelledby="fuel-repair-faq-heading">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
            <h2 id="fuel-repair-faq-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              Questions about fuel and repairs
            </h2>
            <dl className="mt-8 divide-y divide-sand-200 border-y border-sand-200">
              {faqs.map((item) => (
                <div key={item.question} className="py-6">
                  <dt className="font-serif text-xl font-semibold text-navy-900">{item.question}</dt>
                  <dd className="mt-2 text-base leading-relaxed text-ink">{item.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="border-t-4 border-gold-400 bg-navy-900" aria-labelledby="fuel-repair-cta">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-20">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-400">Cash flow gap estimator</p>
            <h2 id="fuel-repair-cta" className="mt-3 max-w-2xl font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              <a href="/calculator" className="underline decoration-gold-400 decoration-2 underline-offset-4 hover:text-gold-100">
                Want a quick estimate of your cash flow gap?
              </a>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-sand-100">
              A few answers, then a review. The estimator is not an offer. Didact Capital is a matching service, not a lender.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="/calculator" className="btn-primary">
                Estimate the gap
              </a>
              <a href="/apply" className="text-base font-semibold text-gold-400 underline decoration-gold-600/60 underline-offset-4 hover:text-gold-100">
                Or start the full application
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
