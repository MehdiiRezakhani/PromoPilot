import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustSection from "@/components/TrustSection";
import ProblemSection from "@/components/ProblemSection";
import AnswersSection from "@/components/AnswersSection";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import WhyChoose from "@/components/WhyChoose";
import DemoSection from "@/components/DemoSection";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <TrustSection />
      <ProblemSection />
      <AnswersSection />
      <HowItWorks />
      <Features />
      <WhyChoose />
      <DemoSection />
      <CTASection />
      <FAQ />
      <Footer />
    </main>
  );
}
