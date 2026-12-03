import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LegalDocument } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Privacy Policy | Didact Capital",
  description:
    "How Didact Capital collects, uses, and shares information you submit at didactcapital.fund.",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main id="main" className="bg-sand-50">
        <LegalDocument section="privacy" />
      </main>
      <Footer />
    </>
  );
}
