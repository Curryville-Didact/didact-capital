import type { Metadata } from "next";
import { OfferCalculator } from "@/components/check-my-offer/OfferCalculator";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Check My Offer | Didact Capital",
  description:
    "Estimate the total payback, cost, and approximate annualized cost from the numbers in an offer you already have.",
};

export default function CheckMyOfferPage() {
  return (
    <>
      <Header />
      <main id="main" className="bg-sand-50 dark:bg-navy-950">
        <OfferCalculator />
      </main>
      <Footer />
    </>
  );
}
