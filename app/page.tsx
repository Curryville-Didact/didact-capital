import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Industries } from "@/components/Industries";
import { MobileFundingBar } from "@/components/MobileFundingBar";
import { Problem } from "@/components/Problem";

export default function HomePage() {
  return (
    <>
      <Header overlay />
      <main id="main">
        <Hero />
        <Problem />
        <HowItWorks />
        <Industries />
      </main>
      <Footer />
      <MobileFundingBar />
    </>
  );
}
