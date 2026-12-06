import type { Metadata } from "next";
import { OfferCalculator } from "@/components/check-my-offer/OfferCalculator";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Check My Offer | Didact Capital",
  description: "Estimate payback, cost, monthly payment, and effective APR from an advance offer.",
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
