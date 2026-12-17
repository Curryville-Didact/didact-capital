import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

const faqs = [
  {
    question: "Is there one right dollar amount?",
    answer:
      "No. A percentage of revenue describes a cushion, not the week you are in. The useful figure is costs due before the related money arrives, minus cash already in the operating account.",
  },
  {
    question: "Should I count retainage or unpaid settlements as cash I already have?",
    answer:
      "No. A settlement that is promised and retainage held until closeout are receivables. Counting them as available is how an estimate comes out too small.",
  },
  {
    question: "How is the trucking gap different from the construction gap?",
    answer:
      "Both are a wait. Trucking usually waits on broker or shipper terms while fuel and repairs are due now. Construction usually waits on draws and retainage while payroll and materials are due now. The paperwork and the dollar amount are different even when monthly revenue looks similar.",
  },
  {
    question: "What does the estimator actually do?",
    answer:
      "It asks for the type of business, time in business, the main cash-flow pressure, and an amount range. It saves those answers for review. It does not calculate a rate and it does not approve a request.",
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
  title: "How Much Working Capital Do I Need? | Didact Capital",
  description:
    "Why trucking and construction need different working-capital amounts, with a short example and the factors that change the number. Then estimate your own gap.",
};

export default function HowMuchWorkingCapitalPage() {
  return (
    <>
      <Header />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <section className="bg-navy-900 text-white" aria-labelledby="how-much-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-400">Working capital amount</p>
            <h1
              id="how-much-heading"
              className="mt-4 max-w-3xl font-serif text-[2rem] font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl"
            >
              How Much Working Capital Does Your Business Actually Need?
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sand-100 sm:text-xl">
              A single dollar figure from a generic calculator usually ignores how you get paid. The useful number is the gap between costs that are due and money that has not arrived.
            </p>
          </div>
        </section>

        <div className="relative h-56 bg-navy-950 sm:h-72">
          <Image
            src="/images/flatbed-night.jpg"
            alt="Modern flatbed semi truck hauling steel beams on a highway at night"
            fill
            sizes="100vw"
            className="object-cover object-[center_40%]"
          />
        </div>

        <article className="bg-white">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-navy-900">One number is hard because the calendar is the point</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink">
              <p>
                People search for a working-capital amount because they want a figure they can plan around. Formulas you will see online often take a percentage of revenue, or a number of months of expenses, and call that the answer. Those formulas describe a cushion. They do not describe the week you are in.
              </p>
              <p>
                Working capital, in plain terms, is the cash you need to operate between the day a cost is due and the day the related revenue is collected. If customers paid you the morning you incurred the cost, the need would be small. Most construction companies and trucking companies are not paid that way. The amount you need is driven by that delay, by how lumpy the costs are, and by how much cash you already keep in the operating account.
              </p>
              <p>
                Two businesses that each bill about $20,000 in a month can still need different cash. The owner-operator is waiting 30 days on broker pay, with fuel and a repair due this week. The contractor is waiting 45 days on a draw, with 10% of the billing held as retainage, and has payroll and a material bill due first. The revenue is similar. The working capital each one needs this month is not.
              </p>
            </div>

            <h2 className="mt-12 font-serif text-3xl font-semibold tracking-tight text-navy-900">The factors that actually move the number</h2>
            <h3 className="mt-8 font-serif text-2xl font-semibold text-navy-900">Industry and how you get paid</h3>
            <p className="mt-4 text-base leading-relaxed text-ink">
              A carrier waiting on broker settlements and a contractor waiting on draws are both waiting, and the paperwork is different. Freight bills, pay applications, retainage, and progress billing each have their own lag. The industry matters because it tells you which lag you are measuring. It does not, by itself, produce a dollar amount.
            </p>
            <h3 className="mt-8 font-serif text-2xl font-semibold text-navy-900">Payment terms</h3>
            <p className="mt-4 text-base leading-relaxed text-ink">
              Terms are the center of the estimate. If a broker pays in 30 days and your fuel is due weekly, you are funding roughly a month of fuel before that settlement arrives, plus whatever else came due in the same stretch. If a draw takes 45 days and payroll is weekly, you are funding several payrolls against one pay app. Shorter terms shrink the gap. Slower customers widen it. A book of mixed terms means you should look at the slowest money you are counting on, not the average you wish you had.
            </p>
            <h3 className="mt-8 font-serif text-2xl font-semibold text-navy-900">Seasonality and one-time hits</h3>
            <div className="mt-4 space-y-5 text-base leading-relaxed text-ink">
              <p>
                Construction volume moves with weather and bid cycles. Trucking volume moves with freight seasons, and costs move with fuel prices and unexpected repairs. A year-round average hides the month when cash is tightest. The amount you need is closer to the worst ordinary month than to the average month.
              </p>
              <p>
                A repair, an insurance renewal, a material buy for a new phase, or a down payment on equipment can sit on top of the ordinary gap. Those are not the same as funding a normal pay delay. Separate them when you think about the number. A provider will separate them too.
              </p>
            </div>
            <h3 className="mt-8 font-serif text-2xl font-semibold text-navy-900">Cash you already have</h3>
            <p className="mt-4 text-base leading-relaxed text-ink">
              The need is not the whole cost. It is the cost minus what is already in the operating account and what will reliably arrive before the due date. A settlement that is promised but not in the account yet is not cash. Retainage that is held until closeout is not cash. Counting those as available is how estimates come out too small.
            </p>

            <h2 className="mt-12 font-serif text-3xl font-semibold tracking-tight text-navy-900">A short read for trucking</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink">
              <p>
                For an owner-operator or a small fleet, start with the costs that hit before the oldest open freight bill pays: fuel, repairs that cannot wait, insurance, and truck or trailer payments. Then look at how long that oldest bill has been out. A week of fuel is a smaller figure than a month of fuel plus a shop invoice. New authorities often have the same costs with fewer settled bills behind them, so the gap shows up sooner.
              </p>
              <p>
                If the pressure is one unpaid load, factoring or broker quick pay is aimed at that invoice. If the pressure is fuel and repairs across the week, the question is working capital for operations. If the pressure is a down payment on a truck or trailer, that is equipment. Naming which one it is keeps the amount honest. More on the operating side is in{" "}
                <a href="/working-capital-for-truckers" className="font-semibold text-navy-800 underline decoration-gold-500/70 underline-offset-4">
                  working capital for truckers
                </a>
                .
              </p>
            </div>

            <h2 className="mt-12 font-serif text-3xl font-semibold tracking-tight text-navy-900">A short read for construction</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink">
              <p>
                For a contractor or subcontractor, list payrolls, material bills, and rental or fuel that come due before the next draw you can actually count on. Add retainage only as money you do not have, not as money you do. If a pay app missed a cutoff, use the next realistic release date, not the date you submitted the billing.
              </p>
              <p>
                Materials and crew costs on a job that is already billed are a common gap. Startup costs before the first draw are another. Equipment is a third and should be called equipment. The amount is the sum of what is due in that window, minus cash already on hand. A longer explanation of draws and retainage is in{" "}
                <a href="/construction-cash-flow-financing" className="font-semibold text-navy-800 underline decoration-gold-500/70 underline-offset-4">
                  construction cash flow financing
                </a>
                .
              </p>
            </div>

            <h2 className="mt-12 font-serif text-3xl font-semibold tracking-tight text-navy-900">Use the estimator for your own range</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink">
              <p>
                After you have a rough window in mind, the cash flow gap estimator is the practical next step on this site. It asks for the type of business, time in business, the main cash-flow pressure, and an amount range from under $10k through $100k or more, including “not sure.” You can add an MC, DOT, or contractor license if you have one. It does not calculate a rate, and it does not approve a request.
              </p>
              <p>
                Didact Capital is a matching service. A funder or lender decides whether any option fits and what it costs. The full application is a separate step.
              </p>
            </div>

          </div>
        </article>

        <section className="bg-sand-50" aria-labelledby="how-much-faq-heading">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
            <h2 id="how-much-faq-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              Questions about the amount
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

        <section className="border-t-4 border-gold-400 bg-navy-900" aria-labelledby="how-much-cta">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-20">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-400">Cash flow gap estimator</p>
            <h2 id="how-much-cta" className="mt-3 max-w-2xl font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              <a href="/calculator" className="underline decoration-gold-400 decoration-2 underline-offset-4 hover:text-gold-100">
                Want a quick estimate of your cash flow gap?
              </a>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-sand-100">
              Answer a few questions. We’ll review what you shared. This is not an offer and not a guarantee of approval.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="/calculator" className="btn-primary">
                Open the estimator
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
