import type { Metadata } from "next";
import { CashFlowEstimator } from "@/components/calculator/CashFlowEstimator";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Cash Flow Gap Estimator | Didact Capital",
  description:
    "Enter monthly costs and how long you wait to get paid. See an estimated cash-flow gap, then leave contact details if you want a follow-up.",
};

export default function CalculatorPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="bg-navy-900 text-white" aria-labelledby="calculator-heading">
          <div className="mx-auto max-w-page px-5 py-14 sm:px-8 sm:py-20">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-400">Cash flow gap estimator</p>
            <h1
              id="calculator-heading"
              className="mt-4 max-w-3xl font-serif text-[2rem] font-semibold leading-[1.15] tracking-tight sm:text-5xl"
            >
              Tell us where the cash gap is
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-sand-100">
              Enter a few numbers and see an estimated gap before you share contact details. It is not an application and
              it does not guarantee an offer.
            </p>
          </div>
        </section>
        <section className="bg-sand-50">
          <div className="mx-auto max-w-xl px-5 py-12 sm:px-8 sm:py-16">
            <CashFlowEstimator />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
