import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Construction Cash Flow Financing for Contractors | Didact Capital",
  description:
    "How contractors and subcontractors cover retainage, slow draws, materials, and payroll while a pay app is still open. What reviewers actually look at.",
};

export default function ConstructionCashFlowFinancingPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="bg-navy-900 text-white" aria-labelledby="construction-cash-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-400">Construction cash flow</p>
            <h1
              id="construction-cash-heading"
              className="mt-4 max-w-3xl font-serif text-[2rem] font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl"
            >
              Construction Cash Flow Financing When Draws and Retainage Lag
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sand-100 sm:text-xl">
              The work can be in place and billed, and the cash still sitting in someone else’s approval chain.
            </p>
          </div>
        </section>

        <article className="bg-white">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-navy-900">Retainage and slow pay are built into the job</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink">
              <p>
                Construction gets paid in stages, and each stage has a lag. A contractor or subcontractor bills a pay application. The general contractor or the owner reviews it. A draw is approved, sometimes reduced, and then released. On top of that, retainage holds back a percentage of each pay app until the job is closed out. The work is done. A slice of the money is earned and still unavailable.
              </p>
              <p>
                Materials and payroll do not follow that calendar. The supplier wants payment when the material is delivered or on their own terms, which are often shorter than the owner’s draw cycle. Crews are paid weekly or biweekly. Fuel, equipment rental, and subcontractors down the line have their own due dates. The cash-flow gap is the time between those due dates and the day the draw actually lands.
              </p>
              <p>
                Cash flow financing, in this setting, is money used to cover that timing. It is not a promise that a job will profit, and it is not a substitute for a pay app that was never going to be approved. It is a way some contractors bridge payroll, materials, or mobilization while a legitimate bill works through someone else’s process. Whether a provider will fund that bridge is their decision.
              </p>
            </div>

            <h2 className="mt-12 font-serif text-3xl font-semibold tracking-tight text-navy-900">What the gap looks like on a real job</h2>
            <h3 className="mt-8 font-serif text-2xl font-semibold text-navy-900">A draw that slips a cycle</h3>
            <div className="mt-4 space-y-5 text-base leading-relaxed text-ink">
              <p>
                Say a specialty trade bills on the 25th. The general contractor includes that billing in the owner pay app at the end of the month. The owner pays the general contractor weeks later, and the general contractor then pays the trade. One missed cutoff, a question about a change order, or a lien waiver that is still out can push the money into the next cycle. The crew that installed the work has already been paid by the trade, or is about to be.
              </p>
              <p>
                The gap is not theoretical. It is payroll due Friday and a draw that moved from this month to next month. Materials for the next phase may already be on the job because the schedule did not move with the payment.
              </p>
            </div>

            <h3 className="mt-8 font-serif text-2xl font-semibold text-navy-900">Retainage that stacks up</h3>
            <div className="mt-4 space-y-5 text-base leading-relaxed text-ink">
              <p>
                Five or ten percent held on every pay app does not feel large on one invoice. Across a six-month job it becomes a meaningful balance that the contractor cannot use for the next mobilization. Closeout can take longer than the work. Punch lists, as-builts, and final lien waivers sit between the last day on site and the release of retainage.
              </p>
              <p>
                Contractors sometimes treat retainage as profit that will arrive later. The operating account does not get to treat it that way. Rent, insurance, and the next job’s startup costs are due while retainage is still held. A reviewer who understands construction will ask how much is outstanding and whether the jobs holding it are actually near closeout.
              </p>
            </div>

            <h3 className="mt-8 font-serif text-2xl font-semibold text-navy-900">Materials and payroll on different clocks</h3>
            <div className="mt-4 space-y-5 text-base leading-relaxed text-ink">
              <p>
                A supplier may deliver a month of material against a credit line and then tighten that line. Payroll cannot be delayed the way a supplier sometimes can. When both come due in the same week as a slow draw, the operating account is doing three jobs at once: paying people, paying for material already installed, and waiting on a pay app.
              </p>
              <p>
                Mobilization has the same shape at the start of a job. Bond, insurance endorsements, and the first material buy happen before the first draw. The contract may be signed and the schedule real, and the first cash from the project still in the future.
              </p>
            </div>

            <h2 className="mt-12 font-serif text-3xl font-semibold tracking-tight text-navy-900">What lenders look at for contractors</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink">
              <p>
                A capital provider that considers construction usually starts with the business, not with a slogan about fast funding. Time in business shows whether the company has lived through more than one job cycle. Recent business bank statements show how draws arrive and how fast they leave. A reviewer looks at deposits from customers, payments to payroll and suppliers, returned items, and the balance that remains between deposits.
              </p>
              <p>
                The use of funds matters. Payroll between draws, materials, mobilization, and equipment are related and still distinct. A provider may fund one of those and not another. Saying which one you need, and a realistic amount range, is more useful than a round number with no job behind it.
              </p>
              <p>
                Licenses and the type of work help a provider decide whether the file is in a trade they take. They do not replace the bank statements. Existing loans and equipment notes matter because they already claim part of the cash flow. Mention them. Hiding them does not make the review shorter.
              </p>
              <p>
                Credit can be part of the file. For many contractors it is read alongside the work and the deposits, not instead of them. There is no score Didact sets, and there is no approval Didact can give. Didact Capital introduces owners to third-party capital providers. The provider decides the amount, the cost, and whether the jobs and the statements support the request. Any disclosure they are required to give you comes from them.
              </p>
              <p>
                If you want to name the gap before a full application, the estimator asks what kind of business you run, how long it has been operating, whether the pressure is retainage, slow draws, payroll, materials, or something else, and a rough amount. That is a picture of the situation. It is not a quote.
              </p>
            </div>
          </div>
        </article>

        <section className="bg-navy-900" aria-labelledby="construction-cash-cta">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-20">
            <h2 id="construction-cash-cta" className="max-w-2xl font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              <a href="/calculator" className="underline decoration-gold-400 underline-offset-4 hover:text-gold-100">
                Want a quick estimate of your cash flow gap?
              </a>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-sand-100">
              A few questions, then a review. The estimator does not approve financing. Didact Capital is a matching service, not a lender.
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
