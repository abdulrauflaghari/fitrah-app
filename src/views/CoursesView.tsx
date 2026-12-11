import { CoursesFeaturesSection } from "@/components/courses/courses-features-section";
import { CoursesHeroSection } from "@/components/courses/courses-hero-section";
import { EnrichmentSection } from "@/components/courses/enrichment-section";
import { SpecializedCoursesSection } from "@/components/courses/specialized-courses-section";
import { CtaSection } from "@/components/home/cta-section";
import { HomeFooter } from "@/components/home/home-footer";
import { ProgramsSection } from "@/components/home/programs-section";
import { WhatsAppFloat } from "@/components/home/whatsapp-float";

export default function CoursesView() {
  return (
    <>
      <WhatsAppFloat />
      <CoursesHeroSection />
      <CoursesFeaturesSection />
      <ProgramsSection />
      <SpecializedCoursesSection />
      <EnrichmentSection />
      <CtaSection />
      <HomeFooter />
    </>
  );
}