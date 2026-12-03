import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Equipment Financing | Didact Capital",
  description: "Equipment loans and financing for contractors and truckers.",
};

const painPoints = [
  {
    title: "Equipment down means revenue down",
    body: "An excavator or a truck that cannot work stops the jobs and the loads that pay for it. The repair or the replacement does not wait on the next check.",
  },
  {
    title: "New equipment costs more than cash on hand",
    body: "Buying outright can empty the account that covers payroll, fuel, and materials. Equipment financing for contractors is a way to spread that cost instead of draining working capital.",
  },
  {
    title: "Leasing versus buying is easy to mix up",
    body: "A lease, a loan, and a sale-leaseback are different deals. The paperwork, the end of the term, and who owns the machine are not the same.",
  },
  {
    title: "Not every funder knows this equipment",
    body: "Some providers finance construction iron and trucks. Many do not. A general offer can ignore how the machine earns.",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us what the machine is for",
    body: "Excavator, truck, or another piece of equipment, new or used, and whether you want to buy or lease.",
  },
  {
    number: "02",
    title: "We look for a provider that finances equipment",
    body: "We introduce you only to a capital provider that considers construction or trucking equipment. We do not send your file until you approve that introduction.",
  },
  {
    number: "03",
    title: "You work with that provider",
    body: "If you approve, you deal with them on the down payment, the term, and the collateral. Didact is the matching service. We are not the lender.",
  },
];

const faqs = [
  {
    question: "What down payment do equipment loans require?",
    answer:
      "There is no down payment Didact sets. A provider may ask for one, and the amount depends on the equipment, its age, and the file. We do not quote a percentage.",
  },
  {
    question: "What terms and rates should I expect?",
    answer:
      "Term length and pricing are set by the capital provider, not by Didact. We do not publish an APR, a factor rate, or a standard term. Ask the provider you choose for the full cost before you sign.",
  },
  {
    question: "Can I finance used equipment?",
    answer:
      "Used equipment can be financed. Age, hours, and condition are what a provider usually reviews. Whether a specific machine qualifies is their decision.",
  },
  {
    question: "Does equipment financing affect my credit?",
    answer:
      "A provider may review credit and may report the account. Didact does not pull credit to make a lending decision, because we do not make one. Ask the provider how they check and report credit.",
  },
  {
    question: "What collateral is required?",
    answer:
      "The equipment itself is often the collateral. A provider may also ask for a guarantee or another asset. What they require is part of their offer, not a rule Didact sets.",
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

export default function EquipmentFinancingPage() {
  return (
    <>
      <Header />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <section className="bg-navy-900 text-white" aria-labelledby="equipment-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-400">Equipment financing for contractors</p>
            <h1
              id="equipment-heading"
              className="mt-4 max-w-3xl font-serif text-[2rem] font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl"
            >
              Equipment Financing Without Shutting Down Operations
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sand-100 sm:text-xl">
              Get the excavator or the truck you need without emptying the cash that runs the jobs. Equipment loans and financing are separate from the working capital that covers payroll, fuel, and materials.
            </p>
          </div>
        </section>

        <section className="bg-sand-50" aria-labelledby="equipment-gap-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
              <h2 id="equipment-gap-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
                Why the machine and the cash get tangled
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

        <section className="bg-white" aria-labelledby="equipment-steps-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-600">How it works</p>
              <h2 id="equipment-steps-heading" className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
                Three steps. The machine stays the subject.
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

        <section className="bg-sand-50" aria-labelledby="equipment-faq-heading">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
            <h2 id="equipment-faq-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              Questions about equipment loans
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
              If the need is cash between draws, see{" "}
              <a href="/working-capital-for-contractors" className="font-semibold text-navy-800 underline decoration-gold-500/70 underline-offset-4">
                working capital for contractors
              </a>
              . If it is fuel, repairs, or a slow broker, see{" "}
              <a href="/trucking-financing" className="font-semibold text-navy-800 underline decoration-gold-500/70 underline-offset-4">
                trucking financing
              </a>
              . For how bank statements get read, see{" "}
              <a href="/blog/average-daily-balance" className="font-semibold text-navy-800 underline decoration-gold-500/70 underline-offset-4">
                what average daily balance reviewers actually check
              </a>
              .
            </p>
          </div>
        </section>

        <section className="bg-navy-900" aria-labelledby="equipment-cta-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-20">
            <h2 id="equipment-cta-heading" className="max-w-2xl font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              See if an equipment introduction is a fit
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-sand-100">
              Didact Capital matches you with a capital provider. We are not the lender, and we do not guarantee approval, pricing, or terms.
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
