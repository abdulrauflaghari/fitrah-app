import { AchievementsSection } from "@/components/home/achievements-section";
import { CtaSection } from "@/components/home/cta-section";
import { HeroSection } from "@/components/home/hero-section";
import { HomeFooter } from "@/components/home/home-footer";
import { HomeFaqSection } from "@/components/home/faq-section";
import { MethodologySection } from "@/components/home/methodology-section";
import { PricingPlansSection as PricingSection } from "@/components/pricing/pricing-plans-section";
import { ProgramsSection } from "@/components/home/programs-section";
import { TestimonialSection } from "@/components/home/testimonial-section";
import { WhatsAppFloat } from "@/components/home/whatsapp-float";
import { WhyChooseSection } from "@/components/home/why-choose-section";

export default function HomeView() {
  return (
    <>
      <WhatsAppFloat />
      <HeroSection />
      <AchievementsSection />
      <WhyChooseSection />
      <ProgramsSection />
      <MethodologySection />
      <TestimonialSection />
      <PricingSection />
      <HomeFaqSection />
      <CtaSection />
      <HomeFooter />
    </>
  );
}