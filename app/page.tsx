import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { AboutServicesSection } from '@/components/AboutServicesSection';
import { WorksProcessSection } from '@/components/WorksProcessSection';
import { BenefitsFeaturesToolsSection } from '@/components/BenefitsFeaturesToolsSection';
import { DarkShowcaseSection } from '@/components/DarkShowcaseSection';
import { PricingFaqContactSection } from '@/components/PricingFaqContactSection';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f2f2f3] text-[#141416]">
      <Navbar />
      <HeroSection />
      <AboutServicesSection />
      <WorksProcessSection />
      <BenefitsFeaturesToolsSection />
      <DarkShowcaseSection />
      <PricingFaqContactSection />
    </main>
  );
}
