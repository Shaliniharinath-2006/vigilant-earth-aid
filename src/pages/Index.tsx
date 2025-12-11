import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { PollutionIndicator } from "@/components/home/PollutionIndicator";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { TechnologySection } from "@/components/home/TechnologySection";
import { AlgorithmsSection } from "@/components/home/AlgorithmsSection";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PollutionIndicator />
        <FeaturesSection />
        <AlgorithmsSection />
        <TechnologySection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
