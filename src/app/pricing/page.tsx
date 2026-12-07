import type { Metadata } from "next";
import { PricingPageSections } from "@/components/pricing/pricing-sections";

export const metadata: Metadata = {
  title: "Pricing | Fitrah Academy",
  description: "Simple, transparent pricing for Quran and Islamic studies.",
};

export default function PricingPage() {
  return <PricingPageSections />;
}