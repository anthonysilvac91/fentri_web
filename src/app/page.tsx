import { DemoModalProvider } from "@/components/landing/demo-modal-context";
import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import BenefitsStrip from "@/components/landing/BenefitsStrip";
import HowItWorks from "@/components/landing/HowItWorks";
import RoleExperiences from "@/components/landing/RoleExperiences";
import AssetHistory from "@/components/landing/AssetHistory";
import FeaturesGrid from "@/components/landing/FeaturesGrid";
import SecuritySection from "@/components/landing/SecuritySection";
import FinalCta from "@/components/landing/FinalCta";
import Footer from "@/components/landing/Footer";
import DemoModal from "@/components/landing/DemoModal";

export default function Home() {
  return (
    <DemoModalProvider>
      <Header />
      <main>
        <Hero />
        <BenefitsStrip />
        <HowItWorks />
        <RoleExperiences />
        <AssetHistory />
        <FeaturesGrid />
        <SecuritySection />
        <FinalCta />
      </main>
      <Footer />
      <DemoModal />
    </DemoModalProvider>
  );
}
