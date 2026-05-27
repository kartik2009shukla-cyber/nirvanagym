import HeroSection from "@/components/sections/HeroSection";
import MarqueeTicker from "@/components/sections/MarqueeTicker";
import PhilosophySection from "@/components/sections/PhilosophySection";
import ProgramsSection from "@/components/sections/ProgramsSection";
import StatsSection from "@/components/sections/StatsSection";
import FacilitiesSection from "@/components/sections/FacilitiesSection";
import PricingSection from "@/components/sections/PricingSection";
import CommunitySection from "@/components/sections/CommunitySection";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <MarqueeTicker />
      <PhilosophySection />
      <ProgramsSection />
      <StatsSection />
      <FacilitiesSection />
      <PricingSection />
      <CommunitySection />
      <CTASection />
    </>
  );
}
