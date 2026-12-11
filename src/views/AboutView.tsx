import { AboutHeroSection } from "@/components/about/about-hero-section";
import { PhilosophySection } from "@/components/about/philosophy-section";
import { PurposeSection } from "@/components/about/purpose-section";
import { StorySection } from "@/components/about/story-section";
import { TeachersSection } from "@/components/about/teachers-section";
import { CtaSection } from "@/components/home/cta-section";
import { HomeFaqSection } from "@/components/home/faq-section";
import { HomeFooter } from "@/components/home/home-footer";
import { WhatsAppFloat } from "@/components/home/whatsapp-float";

export default function AboutView() {
  return (
    <>
      <WhatsAppFloat />
      <AboutHeroSection />
      <PurposeSection />
      <StorySection />
      <PhilosophySection />
      <TeachersSection />
      <HomeFaqSection />
      <CtaSection />
      <HomeFooter />
    </>
  );
}