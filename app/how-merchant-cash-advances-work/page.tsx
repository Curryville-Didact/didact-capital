import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "How Merchant Cash Advances Work | Didact Capital",
  description: "Plain-English breakdown of MCAs, factor rates, and total cost.",
};

const pros = [
  "Funding is often faster than a bank term loan, because the review is aimed at deposits rather than a long underwriting file.",
  "The payment can move with sales. A slow week pulls less than a busy week when the holdback is a percentage of deposits.",
  "Some providers will review a file a bank declined. That is not the same as an approval.",
];

const cons = [
  "The cost is high. A factor rate is a multiplier on the whole advance, and the total dollars repaid are fixed even if you pay it off quickly.",
  "A daily or weekly holdback comes out before you cover payroll, materials, fuel, or rent. A thin week still has to absorb that pull.",
  "Stacking a second advance on top of the first means two holdbacks at once. The deposits can be spoken for before the business keeps any of them.",
];

const faqs = [
  {
    question: "Is an MCA a loan?",
    answer:
      "A merchant cash advance is usually not structured as a loan. It is a purchase of a portion of future receivables. You receive a lump sum now, and the provider collects an agreed amount from later card sales or bank deposits. The contract, not the marketing name, decides the obligation.",
  },
  {
    question: "What is a factor rate?",
    answer:
      "A factor rate is a multiplier, not an interest rate. The advance times the factor is the total amount you pay back. A 1.30 factor on $50,000 is $65,000 in total payback. It is not an APR. Because the payback is fixed, a shorter repayment period produces a higher effective APR, and that APR can be very high.",
  },
  {
    question: "How is an MCA different from a term loan?",
    answer:
      "A term loan states an amount, an interest rate, and a set number of payments. An MCA states a purchase amount and a factor rate, then collects by a percentage of card sales or bank deposits until the purchased amount is repaid. One is priced as interest over time. The other is priced as a fixed payback on future receipts.",
  },
  {
    question: "Are MCAs legal?",
    answer:
      "Merchant cash advances are a legal form of commercial financing. Some states require the provider to give a written cost disclosure before you sign. That disclosure is the provider's, and it should reach you unchanged. This page is not legal advice.",
  },
  {
    question: "Should I take an MCA?",
    answer:
      "That depends on the total payback, how fast the holdback will be collected, and whether the business can spare that cash every day. Compare the dollars repaid, not just the speed. If a daily pull would miss payroll or a second advance is already in place, the cost can outweigh the speed. Didact does not recommend that you take one.",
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

export default function HowMerchantCashAdvancesWorkPage() {
  return (
    <>
      <Header />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <section className="bg-navy-900 text-white" aria-labelledby="mca-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-400">How merchant cash advances work</p>
            <h1
              id="mca-heading"
              className="mt-4 max-w-3xl font-serif text-[2rem] font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl"
            >
              How Merchant Cash Advances Actually Work
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sand-100 sm:text-xl">
              The honest version, with no sales pitch. What you receive, what you pay back, and why the cost is easy to misread.
            </p>
          </div>
        </section>

        <section className="bg-white" aria-labelledby="mca-explain-heading">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
            <h2 id="mca-explain-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              An MCA is a purchase of future receivables
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-ink">
              <p>
                A merchant cash advance is not a loan. A provider buys a portion of your future receivables. You receive a lump sum. You repay it as a fixed percentage of daily card sales or bank deposits, until the purchased amount is collected.
              </p>
              <p>
                The price is shown as a factor rate, not an APR. Multiply the lump sum by the factor. That product is the total you pay back, regardless of how many weeks it takes.
              </p>
              <p>
                A 1.30 factor on $50,000 means $65,000 in total payback. The extra $15,000 is the cost of the advance. If those deposits are collected quickly, the same $15,000 is paid over fewer days, which can translate to a very high effective APR. A longer collection period spreads the same dollars out and lowers that APR. The factor itself does not change.
              </p>
              <p>
                Some states require the provider to disclose the cost of commercial financing before you sign. Read that disclosure. Didact Capital does not set the factor rate, does not publish an APR, and does not convert a factor rate into one.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-sand-50" aria-labelledby="mca-tradeoff-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <h2 id="mca-tradeoff-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              What people cite, and what it costs
            </h2>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-sand-200 bg-white p-6">
                <h3 className="font-serif text-xl font-semibold text-navy-900">Why businesses consider one</h3>
                <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-relaxed text-ink">
                  {pros.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-sand-200 bg-white p-6">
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

        <section className="bg-white" aria-labelledby="mca-faq-heading">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
            <h2 id="mca-faq-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              Questions worth answering before you sign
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
              Daily deposits are what a holdback is taken from. See{" "}
              <a href="/blog/average-daily-balance" className="font-semibold text-navy-800 underline decoration-gold-500/70 underline-offset-4">
                what average daily balance reviewers actually check
              </a>
              . If the gap is draws and retainage rather than card sales, see{" "}
              <a href="/working-capital-for-contractors" className="font-semibold text-navy-800 underline decoration-gold-500/70 underline-offset-4">
                working capital for contractors
              </a>
              .
            </p>
          </div>
        </section>

        <section className="bg-navy-900" aria-labelledby="mca-cta-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-20">
            <h2 id="mca-cta-heading" className="max-w-2xl font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              See if an introduction is a fit
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-sand-100">
              Didact Capital is a matching service, not a provider of merchant cash advances. We do not guarantee an offer, a factor rate, or a timeline.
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
