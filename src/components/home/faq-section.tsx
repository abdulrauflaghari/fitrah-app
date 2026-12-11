"use client";

import { FaqAccordion } from "@/components/shared/faq-accordion";
import { commonFaq } from "@/content/faq";

export function HomeFaqSection() {
  return <FaqAccordion items={commonFaq} />;
}