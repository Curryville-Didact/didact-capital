import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Trucking Financing | Didact Capital",
  description: "Working capital and freight factoring for owner-operators and fleets.",
};

const painPoints = [
  {
    title: "Fuel and maintenance before freight bills clear",
    body: "The load is delivered. The fuel card and the shop still want payment while the freight bill is open.",
  },
  {
    title: "Insurance and permits due annually",
    body: "Liability, cargo, and permits land as lump sums. They do not wait on the next settlement.",
  },
  {
    title: "Downtime between contracts",
    body: "A truck sitting between loads still has a payment, insurance, and a driver to cover.",
  },
  {
    title: "Slow-paying brokers",
    body: "Broker terms can run 30 days or longer. The truck is already back out while that bill sits.",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us about the trucks",
    body: "Owner-operator or fleet, what you need, and whether it is fuel, repairs, insurance, or the wait on a broker.",
  },
  {
    number: "02",
    title: "We only introduce funders that accept trucking",
    body: "Not every capital provider funds trucking. Freight factoring is one option when the need is tied to open freight bills. We look only for a provider that accepts this industry, and we do not send your file until you approve the introduction.",
  },
  {
    number: "03",
    title: "You work with that provider",
    body: "If you approve, you deal with them directly. Didact is the matching service. We are not the lender, and we do not set the advance or the fee.",
  },
];

const faqs = [
  {
    question: "How does freight factoring work?",
    answer:
      "Freight factoring is when a provider advances part of an unpaid freight bill and collects from the broker later. It is one trucking option, not the only one. The provider sets the advance, the fee, and which bills they will take. Didact does not factor freight.",
  },
  {
    question: "Can I get an advance on a single load?",
    answer:
      "Some factoring arrangements are built around one load. Others cover a book of bills. Whether a single load qualifies is the provider's decision. We do not guarantee an advance.",
  },
  {
    question: "What credit score do truckers need?",
    answer:
      "There is no score Didact requires. A provider may look at credit along with the trucks, the brokers, and the bank statements. Approval is theirs.",
  },
  {
    question: "Can I finance a truck?",
    answer:
      "Buying a truck is a different request from cash for fuel and repairs. Say which one you need. We introduce you only to a provider that considers that request. We do not guarantee equipment financing.",
  },
  {
    question: "What if my broker pays slowly?",
    answer:
      "A slow broker is a common reason to ask. Factoring is aimed at that wait. Other working capital may fit when the need is not one bill. The provider decides which brokers and which terms they will accept.",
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

export default function TruckingFinancingPage() {
  return (
    <>
      <Header />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <section className="bg-navy-900 text-white" aria-labelledby="trucking-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-400">Trucking financing</p>
            <h1
              id="trucking-heading"
              className="mt-4 max-w-3xl font-serif text-[2rem] font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl"
            >
              Trucking Financing for Owner-Operators and Fleets
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sand-100 sm:text-xl">
              Fuel, repairs, and insurance hit before the load pays. Working capital and freight factoring are ways to cover that stretch for an owner-operator or a fleet.
            </p>
          </div>
        </section>

        <section className="bg-sand-50" aria-labelledby="trucking-gap-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
              <h2 id="trucking-gap-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
                Where trucking cash gets stuck
              </h2>
            </div>
            <ul className="mt-10 grid gap-5 md:grid-cols-2">
              {painPoints.map((item) => (
                <li key={item.title} className="rounded-xl border border-sand-200 bg-white p-6 shadow-sm">
                  <h3 className="font-serif text-xl font-semibold text-navy-900">{item.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-mute">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-white" aria-labelledby="trucking-steps-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-600">How it works</p>
              <h2 id="trucking-steps-heading" className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
                Three steps. Only providers that take trucking.
              </h2>
            </div>
            <ol className="mt-10 grid gap-6 lg:grid-cols-3">
              {steps.map((step) => (
                <li key={step.number} className="rounded-xl border border-sand-200 bg-sand-50 p-6">
                  <p className="font-serif text-3xl font-semibold text-gold-600">{step.number}</p>
                  <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-navy-900">{step.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-mute">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-sand-50" aria-labelledby="trucking-faq-heading">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
            <h2 id="trucking-faq-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              Questions truckers ask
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
              Reviews often come down to the balance that stays in the account. Read{" "}
              <a href="/blog/average-daily-balance" className="font-semibold text-navy-800 underline decoration-gold-500/70 underline-offset-4">
                what average daily balance reviewers actually check
              </a>
              . If the work is jobs rather than trucks, see{" "}
              <a href="/working-capital-for-contractors" className="font-semibold text-navy-800 underline decoration-gold-500/70 underline-offset-4">
                working capital for contractors
              </a>
              .
            </p>
          </div>
        </section>

        <section className="bg-navy-900" aria-labelledby="trucking-cta-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-20">
            <h2 id="trucking-cta-heading" className="max-w-2xl font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              See if a trucking introduction is a fit
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-sand-100">
              Didact Capital matches you with a capital provider that accepts trucking. We are not the lender, and we do not guarantee approval, pricing, or timing.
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
