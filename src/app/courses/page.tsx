import type { Metadata } from "next";
import { CoursesFeaturesSection } from "@/components/courses/courses-features-section";
import { CoursesHeroSection } from "@/components/courses/courses-hero-section";
import { EnrichmentSection } from "@/components/courses/enrichment-section";
import { CtaSection } from "@/components/home/cta-section";
import { HomeFooter } from "@/components/home/home-footer";
import { ProgramsSection } from "@/components/home/programs-section";
import { WhatsAppFloat } from "@/components/home/whatsapp-float";

export const metadata: Metadata = {
  title: {
    absolute: "Courses | Fitrah Academy - Quran & Islamic Learning Programs",
  },
  description:
    "Explore Fitrah Academy Quran, Arabic, and Islamic learning programs with certified tutors, structured curriculum, and enrichment courses.",
};

export default function CoursesPage() {
  return (
    <>
      <WhatsAppFloat />
      <CoursesHeroSection />
      <CoursesFeaturesSection />
      <ProgramsSection />
      <EnrichmentSection />
      <CtaSection />
      <HomeFooter />
    </>
  );
}