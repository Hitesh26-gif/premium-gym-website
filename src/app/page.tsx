import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import PricingSection from "@/components/sections/PricingSection";
import TrainersSection from "@/components/sections/TrainersSection";
import TransformationsSection from "@/components/sections/TransformationsSection";
import ContactSection from "@/components/sections/ContactSection";
import MarqueeSection from "@/components/sections/MarqueeSection";

export default function Home() {
  return (
    <main className="bg-black">
      <HeroSection />
      <StatsSection />
      <MarqueeSection />
      <PricingSection />
      <TrainersSection />
      <TransformationsSection />
      <MarqueeSection />
      <ContactSection />
    </main>
  );
}
