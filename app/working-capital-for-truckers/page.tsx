import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

const faqs = [
  {
    question: "How fast can working capital fund?",
    answer:
      "Didact reviews what you send and looks for a fit. How soon any money arrives depends on the capital provider and how complete the file is. We do not guarantee a funding timeline.",
  },
  {
    question: "What do lenders look at for truckers?",
    answer:
      "A provider typically looks at time in business, recent business bank statements, the MC and DOT numbers, and whether the money is for fuel, a repair, insurance, or an equipment down payment. Credit may be part of the file. It is rarely the only part. Approval is the provider’s decision.",
  },
  {
    question: "Does slow broker pay count against me?",
    answer:
      "Slow pay is a reason owners ask, not an automatic disqualifier. Reviewers still look at whether the freight bills are real and how the account behaves between settlements. A book of aging bills with no deposits is a thinner file than a book that does get paid, just later than fuel is due.",
  },
  {
    question: "Is this the same as financing a truck?",
    answer:
      "No. Working capital here means cash for operating costs during the wait: fuel, repairs, insurance. Buying a truck or trailer is equipment financing. Name which one you need. A provider may consider one and not the other.",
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
  title: "Working Capital for Truckers and Owner-Operators | Didact Capital",
  description:
    "Owner-operators and small fleets: fuel and repairs due before a 30-day settlement, what reviewers check, and a short estimator for the cash gap.",
};

export default function WorkingCapitalForTruckersPage() {
  return (
    <>
      <Header />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <section className="bg-navy-900 text-white" aria-labelledby="trucker-capital-heading">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-400">Working capital for truckers</p>
            <h1
              id="trucker-capital-heading"
              className="mt-4 max-w-3xl font-serif text-[2rem] font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl"
            >
              Working Capital for Truckers When Cash Is Tight Between Loads
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sand-100 sm:text-xl">
              The load can be delivered and the settlement still weeks away. Fuel, repairs, and insurance do not wait on the broker.
            </p>
          </div>
        </section>

        <div className="relative h-56 bg-navy-950 sm:h-72">
          <Image
            src="/images/fleet-night.jpg"
            alt="Small fleet of modern semi trucks parked in a yard at night"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <article className="bg-white">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-navy-900">The gap is the time between the work and the check</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink">
              <p>
                An owner-operator or a small fleet gets paid after the paperwork clears. A broker or shipper often pays on terms of 30 days, and some bills sit closer to 45. The truck has already burned fuel, paid a lumper, and rolled back toward the next pickup. The settlement is a receivable. The fuel card and the shop are cash, and they want it now.
              </p>
              <p>
                That timing is the cash-flow gap: the ordinary delay between delivering freight and collecting the freight bill. The size depends on how many trucks are out, how fast brokers pay, and how much of the week’s cost is due before the settlement hits.
              </p>
              <p>
                One week, one truck: the owner delivers a $4,200 load on Monday. The broker pays in 30 days. Fuel that week is $1,100, and the shop wants $1,800 before the truck leaves. About $2,900 is due now. The $4,200 is still a receivable.
              </p>
              <p>
                Working capital, in this setting, is money used to cover operating costs during that wait. It is different from buying a truck. A truck purchase is equipment financing. Fuel, a repair to keep a unit running, and an insurance premium due this month are operating costs. Owners often need one or the other, and sometimes both, but a reviewer treats them as different requests.
              </p>
            </div>

            <h2 className="mt-12 font-serif text-3xl font-semibold tracking-tight text-navy-900">Three situations that open the gap</h2>
            <h3 className="mt-8 font-serif text-2xl font-semibold text-navy-900">A new authority</h3>
            <div className="mt-4 space-y-5 text-base leading-relaxed text-ink">
              <p>
                A new MC number does not come with a pile of settled freight bills. The first loads still have to be fueled, insured, and sometimes factored or financed before a broker has paid the company even once. Insurance down payments land early. Plates and permits land early. The first settlement does not.
              </p>
              <p>
                Reviewers know this pattern. A short time in business does not automatically end a conversation, and it does not guarantee one either. A newer authority usually has less history in the bank account, so the file is thinner. What the money is for, and whether the loads are real, matters more when the operating history is short.
              </p>
            </div>

            <h3 className="mt-8 font-serif text-2xl font-semibold text-navy-900">A breakdown</h3>
            <div className="mt-4 space-y-5 text-base leading-relaxed text-ink">
              <p>
                A turbo, a set of tires, or an aftertreatment repair can cost more than one week of take-home pay. The truck is not earning while it sits. The shop still wants a deposit or payment on completion. If the repair is what puts the unit back on the road, owners look for cash that covers the invoice without parking the truck for lack of parts.
              </p>
              <p>
                A breakdown also stacks on top of the normal pay delay. The load that was already delivered may still be unpaid, and the truck that would have taken the next load is in the bay. The gap is both the open freight bill and the repair bill.
              </p>
            </div>

            <h3 className="mt-8 font-serif text-2xl font-semibold text-navy-900">A slow broker</h3>
            <div className="mt-4 space-y-5 text-base leading-relaxed text-ink">
              <p>
                Some brokers pay near the term they quote. Others stretch it. A book of freight that looks busy on the dispatch board can still leave the operating account thin if the bills are aging. Quick pay from a broker is one way to shorten the wait. It usually comes with a fee taken out of the linehaul. Freight factoring is another: a factor advances part of an unpaid bill and collects from the broker later. The factor sets the advance, the fee, and which brokers they will take.
              </p>
              <p>
                Some owners use a working-capital advance against the business when the need is fuel and repairs rather than one bill. The provider decides which tool fits. Didact Capital does not factor freight and does not set the fee.
              </p>
            </div>

            <h2 className="mt-12 font-serif text-3xl font-semibold tracking-tight text-navy-900">What owners usually want</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink">
              <p>
                Most owner-operators and small fleets are not looking for a lecture on capital structure. They want enough cash to buy fuel, pay the shop, cover an insurance gap, or put money down on a replacement truck or trailer without missing the next load. They also want to know the cost before they sign, and they want the provider to understand that trucking revenue arrives in lumps, not in a smooth weekly salary.
              </p>
              <p>
                A useful question is what the money has to do this month. Fuel and a repair are short. A down payment on equipment is a different use and often a different kind of financing. Mixing those in one request makes the file harder to read. Naming the use, the amount range, and how soon the cash is needed gives a reviewer something concrete.
              </p>
              <p>
                Read the agreement for what is pledged, for recourse, and for what happens if a broker short-pays. Those terms come from the provider, not from a matching service.
              </p>
            </div>

            <h2 className="mt-12 font-serif text-3xl font-semibold tracking-tight text-navy-900">What lenders and funders actually review</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink">
              <p>
                There is no single score that Didact requires, and there is no approval we can promise. A capital provider that funds trucking typically looks at a handful of plain items.
              </p>
              <p>
                Time in business matters because a longer history shows how the account behaves across slow weeks. Recent business bank statements matter more than a single big deposit. Reviewers look at deposits from settlements, withdrawals for fuel and repairs, overdrafts, and the balance that stays in the account between those deposits. A week with a large settlement and an empty account three days later tells a different story than a week where some of that settlement is still there.
              </p>
              <p>
                The MC number and the DOT number tell the provider which carrier they are looking at. They are identifiers, not a credit decision. How the funds will be used matters because fuel, a repair, insurance, and an equipment down payment are not the same request. The overall cash-flow picture is the combination of those pieces: what comes in, what goes out, and how long the unpaid freight sits.
              </p>
              <p>
                Credit may be part of the review. It is rarely the only part for a trucking file. A provider may also look at which brokers are on the bills and whether those brokers pay. Approval, the amount, the fee, and the timing are the provider’s decision. Any cost disclosure a funder is required to give you should come from that funder.
              </p>
              <p>
                If you want a short picture of the gap before you start a full application, the estimator asks for the business type, how long you have been operating, the main pressure on cash, and a rough amount. It does not quote a rate and it does not approve anything. From there, the application is a separate step. If you are trying to put a dollar range on the wait, see{" "}
                <a href="/how-much-working-capital-do-i-need" className="font-semibold text-navy-800 underline decoration-gold-500/70 underline-offset-4">
                  how much working capital a business actually needs
                </a>
                . The same timing problem shows up on job sites as draws and retainage, covered in{" "}
                <a href="/construction-cash-flow-financing" className="font-semibold text-navy-800 underline decoration-gold-500/70 underline-offset-4">
                  construction cash flow financing
                </a>
                .
              </p>
            </div>
          </div>
        </article>

        <section className="bg-sand-50" aria-labelledby="trucker-faq-heading">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
            <h2 id="trucker-faq-heading" className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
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
          </div>
        </section>

        <section className="border-t-4 border-gold-400 bg-navy-900" aria-labelledby="trucker-capital-cta">
          <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-20">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-400">Cash flow gap estimator</p>
            <h2 id="trucker-capital-cta" className="mt-3 max-w-2xl font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              <a href="/calculator" className="underline decoration-gold-400 decoration-2 underline-offset-4 hover:text-gold-100">
                Want a quick estimate of your cash flow gap?
              </a>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-sand-100">
              The estimator takes a few answers and saves them for review. It is not an offer. Didact Capital is a matching service, not a lender.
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
