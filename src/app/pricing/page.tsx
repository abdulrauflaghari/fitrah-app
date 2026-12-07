import type { Metadata } from "next";
import { PricingHeroSection } from "@/components/pricing/pricing-hero-section";
import { PricingIncludedSection } from "@/components/pricing/pricing-included-section";
import { PricingPlansSection } from "@/components/pricing/pricing-plans-section";
import { CtaSection } from "@/components/home/cta-section";
import { HomeFaqSection } from "@/components/home/faq-section";
import { HomeFooter } from "@/components/home/home-footer";
import { WhatsAppFloat } from "@/components/home/whatsapp-float";

export const metadata: Metadata = {
  title: {
    absolute: "Fitrah Academy",
  },
  description: "Learn Quran Online",
};

export default function PricingPage() {
  return (
    <>
      <WhatsAppFloat />
      <PricingHeroSection />
      <PricingPlansSection />
      <PricingIncludedSection />
      <HomeFaqSection />
      <CtaSection />
      <HomeFooter />
    </>
  );
}