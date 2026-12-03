import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LegalDocument } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Terms of Service | Didact Capital",
  description:
    "Terms for using Didact Capital, a matching service operated by Surplus Savvy LLC.",
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main id="main" className="bg-sand-50">
        <LegalDocument section="terms" />
      </main>
      <Footer />
    </>
  );
}
