import { HeroSection } from "@/components/HeroSection";
import { AIMatchSection } from "@/components/AIMatchSection";
import { FeaturedCatsSection } from "@/components/FeaturedCatsSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CTAFooter } from "@/components/CTAFooter";

export default function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground" dir="rtl" lang="ar">
      <HeroSection />
      <AIMatchSection />
      <FeaturedCatsSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <CTAFooter />
    </div>
  );
}