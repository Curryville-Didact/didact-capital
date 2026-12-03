import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Freight Factoring for Owner-Operators | Didact Capital",
  description: "Get paid faster on freight bills with factoring.",
};

const painPoints = [
  {
    title: "Brokers paying slow",
    body: "The load is delivered and the broker still has 30 to 60 days. The truck is already on the next run.",
  },
  {
    title: "Cash gaps between loads",
    body: "Settlement from the last load has not landed, and the next one still needs fuel, a lumper, or a repair.",
  },
  {
    title: "Fuel cards maxed out",
    body: "The card hits its limit before the freight bill clears. The truck does not move without fuel.",
  },
];

const pros = [
  "You can get most of a freight bill before the broker pays, instead of waiting out their terms.",
  "The advance is tied to a specific invoice, so it can cover fuel and repairs between loads.",
  "It is a sale of that invoice, not a new installment loan stacked on the truck.",
];

const cons = [
  "The discount is a real cost. A fee on every bill adds up, especially when the rate on the load was already thin.",
  "You give the factor the right to collect from the broker. You do not control that follow-up.",
  "Not every broker allows it, and a factor can refuse a broker or a bill.",
  "Some contracts require every invoice, not the ones you pick. Read that before you sign.",
  "If the broker never pays, the contract may require you to pay the advance back. That depends on the agreement.",
];

const steps = [
  {
    number: "01",
    title: "Tell us about the freight bills",
    body: "Owner-operator or small fleet, which brokers you haul for, and whether you need an advance on open bills.",
  },
  {
    number: "02",
    title: "We look for a factor that takes trucking",
    body: "Not every funder factors freight. We introduce you only to one that does, and only after you approve it.",
  },
  {
    number: "03",
    title: "You work with that factor",
    body: "If you approve, you sell invoices to them under their contract. Didact is the matching service. We do not buy your invoices or set the fee.",
  },
];

const faqs = [
  {
    question: "Is factoring a loan?",
    answer:
      "Freight factoring is usually a sale of invoices, not a loan. You sell the freight bill, the factor advances most of it, and they collect from the broker. The contract can still include recourse if the broker does not pay. Read that term. Didact does not make the advance.",
  },
  {
    question: "What does factoring cost?",
    answer:
      "The factor keeps a fee, often described as a discount on the invoice. The amount depends on the factor, the broker, and how long the bill is outstanding. Didact does not publish a factor rate or convert one to an APR. Ask the factor for the full fee before you sign.",
  },
  {
    question: "Do brokers allow factoring?",
    answer:
      "Some do and some do not. A notice of assignment is common, which tells the broker to pay the factor. If a broker refuses, that bill may not be factorable. The factor decides which brokers they will accept.",
  },
  {
    question: "Can I factor just some loads?",
    answer:
      "Sometimes. Spot factoring covers selected bills. Other agreements require every invoice from the carriers they sign. Which one you are offered is in the contract, not a promise from Didact.",
  },
  {
    question: "What happens if a broker doesn't pay?",
    answer:
      "The factor is the one collecting. If the broker still does not pay, a recourse agreement can require you to repay the advance or replace the invoice. A non-recourse agreement limits that, and it usually costs more. The contract states which one you have.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function FactoringForOwnerOperatorsPage() {
  return (
    <>
      <Header />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <section className="bg-navy-900 text-white" aria-labelledby="factoring-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-400">Freight factoring for owner-operators</p>
            <h1
              id="factoring-heading"
              className="mt-4 max-w-3xl font-serif text-[2rem] font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl"
            >
              Stop Waiting 30 to 60 Days for Freight Bills
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sand-100 sm:text-xl">
              Factoring is built to turn a freight invoice into cash sooner, sometimes the same day, instead of waiting on the broker to pay.
            </p>
          </div>
        </section>

        <section className="bg-white" aria-labelledby="factoring-explain-heading">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
            <h2 id="factoring-explain-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              What freight factoring is
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-ink">
              <p>
                You sell your freight invoices to a factor at a discount. They advance most of the money up front, then collect the bill from the broker. When the broker pays, you receive the rest, minus the factor&apos;s fee.
              </p>
              <p>
                Didact Capital does not buy invoices. We introduce owner-operators to a factor only if that provider accepts trucking, and only after you approve the introduction. The advance, the fee, and the timing are the factor&apos;s. We do not guarantee same-day cash.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-sand-50" aria-labelledby="factoring-gap-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
              <h2 id="factoring-gap-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
                Where the wait shows up
              </h2>
            </div>
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {painPoints.map((item) => (
                <li key={item.title} className="rounded-xl border border-sand-200 bg-white p-6 shadow-sm">
                  <h3 className="font-serif text-xl font-semibold text-navy-900">{item.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-mute">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-white" aria-labelledby="factoring-pros-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <h2 id="factoring-pros-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              What you gain, and what it costs
            </h2>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-sand-200 bg-sand-50 p-6">
                <h3 className="font-serif text-xl font-semibold text-navy-900">Why operators use it</h3>
                <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-relaxed text-ink">
                  {pros.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-sand-200 bg-sand-50 p-6">
                <h3 className="font-serif text-xl font-semibold text-navy-900">The cost, plainly</h3>
                <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-relaxed text-ink">
                  {cons.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-sand-50" aria-labelledby="factoring-steps-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-600">How it works</p>
              <h2 id="factoring-steps-heading" className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
                Three steps. You approve the introduction.
              </h2>
            </div>
            <ol className="mt-10 grid gap-6 lg:grid-cols-3">
              {steps.map((step) => (
                <li key={step.number} className="rounded-xl border border-sand-200 bg-white p-6">
                  <p className="font-serif text-3xl font-semibold text-gold-600">{step.number}</p>
                  <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-navy-900">{step.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-mute">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-white" aria-labelledby="factoring-faq-heading">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
            <h2 id="factoring-faq-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              Questions owner-operators ask
            </h2>
            <dl className="mt-8 divide-y divide-sand-200 border-y border-sand-200">
              {faqs.map((item) => (
                <div key={item.question} className="py-6">
                  <dt className="font-serif text-xl font-semibold text-navy-900">{item.question}</dt>
                  <dd className="mt-2 text-base leading-relaxed text-ink">{item.answer}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-base leading-relaxed text-ink">
              For fuel, repairs, and other trucking options besides factoring, see{" "}
              <a href="/trucking-financing" className="font-semibold text-navy-800 underline decoration-gold-500/70 underline-offset-4">
                trucking financing
              </a>
              . For how statements get read, see{" "}
              <a href="/blog/average-daily-balance" className="font-semibold text-navy-800 underline decoration-gold-500/70 underline-offset-4">
                what average daily balance reviewers actually check
              </a>
              .
            </p>
          </div>
        </section>

        <section className="bg-navy-900" aria-labelledby="factoring-cta-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-20">
            <h2 id="factoring-cta-heading" className="max-w-2xl font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              See if a factoring introduction is a fit
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-sand-100">
              Didact Capital matches you with a factor. We are not the factor, and we do not guarantee an advance, a fee, or how fast a broker pays.
            </p>
            <a href="/apply" className="btn-primary mt-8">
              See if we can match you
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
