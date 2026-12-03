import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Working Capital for Contractors | Didact Capital",
  description: "Fast working capital for general contractors and specialty trades. Cash tied up in draws, retainage, or slow payments?",
};

const painPoints = [
  {
    title: "Waiting on progress payments",
    body: "The work is billed, and the draw is still in review. Crew, fuel, and the next mobilization do not pause for that approval.",
  },
  {
    title: "Retainage holding cash",
    body: "A slice of every pay app stays back until the job closes out. That cash is earned and still unavailable.",
  },
  {
    title: "Materials and subs due before the next draw",
    body: "Suppliers and subcontractors want payment when the work happens, not when the owner releases the next draw.",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us about the jobs",
    body: "Share the trade, what you need, and whether it is for payroll, materials, or the gap before the next draw.",
  },
  {
    number: "02",
    title: "We match you with a provider that funds contractors",
    body: "We look for a capital provider that works with construction. We only introduce you if you approve it.",
  },
  {
    number: "03",
    title: "You decide, then you work with them",
    body: "If you approve the introduction, you deal directly with that provider. Didact stays the matching service. We are not the lender.",
  },
];

const faqs = [
  {
    question: "How fast can I get working capital?",
    answer:
      "Didact reviews the request and looks for a fit. How soon any money arrives depends on the capital provider and how complete the file is. We do not guarantee a funding timeline.",
  },
  {
    question: "Do I need good credit?",
    answer:
      "Credit is one item a provider may review. It is not the only one. Contractors are often reviewed on the business, the work, and the bank statements. Approval is the provider's decision.",
  },
  {
    question: "What do lenders look at for contractors?",
    answer:
      "A provider typically looks at the business, how long it has been operating, recent bank activity, and what the money is for. The day-to-day balance in the account is one pattern that shows up in that review.",
  },
  {
    question: "Can I use it for payroll between draws?",
    answer:
      "Payroll between draws is a common reason contractors ask. Materials and subcontractors are too. The provider you choose sets the permitted use.",
  },
  {
    question: "What happens if I have an existing loan?",
    answer:
      "An existing loan does not automatically end the request. Include it when you apply. The provider decides whether another obligation fits. We do not promise that it will.",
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

export default function WorkingCapitalForContractorsPage() {
  return (
    <>
      <Header />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <section className="bg-navy-900 text-white" aria-labelledby="contractor-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-400">Working capital for contractors</p>
            <h1
              id="contractor-heading"
              className="mt-4 max-w-3xl font-serif text-[2rem] font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl"
            >
              Working Capital for Contractors When Draws Don&apos;t Come Fast Enough
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sand-100 sm:text-xl">
              Bridge the gap between finishing the work and getting paid. Draws, retainage, and slow pay apps can leave cash tied up while the job keeps moving.
            </p>
          </div>
        </section>

        <section className="bg-sand-50" aria-labelledby="contractor-gap-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
              <h2 id="contractor-gap-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
                Where contractor cash gets stuck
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

        <section className="bg-white" aria-labelledby="contractor-steps-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-600">How it works</p>
              <h2 id="contractor-steps-heading" className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
                Three steps. Built around draws.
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

        <section className="bg-sand-50" aria-labelledby="contractor-faq-heading">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
            <h2 id="contractor-faq-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              Questions contractors ask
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
              Bank statements often come down to the balance that stays in the account. Read{" "}
              <a href="/blog/average-daily-balance" className="font-semibold text-navy-800 underline decoration-gold-500/70 underline-offset-4">
                what average daily balance reviewers actually check
              </a>
              . If the business is trucks rather than jobs, see{" "}
              <a href="/trucking-financing" className="font-semibold text-navy-800 underline decoration-gold-500/70 underline-offset-4">
                trucking financing
              </a>
              .
            </p>
          </div>
        </section>

        <section className="bg-navy-900" aria-labelledby="contractor-cta-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-20">
            <h2 id="contractor-cta-heading" className="max-w-2xl font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              See if a contractor introduction is a fit
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-sand-100">
              Didact Capital matches you with a capital provider. We are not the lender, and we do not guarantee approval, pricing, or timing.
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
