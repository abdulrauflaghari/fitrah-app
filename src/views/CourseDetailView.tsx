import { CoursesFeaturesSection } from "@/components/courses/courses-features-section";
import { CourseDetailContent } from "@/components/courses/course-detail-content";
import { CourseDetailHero } from "@/components/courses/course-detail-hero";
import { CourseNotFound } from "@/components/courses/course-not-found";
import { CourseRelatedSection } from "@/components/courses/course-related-section";
import { NamesOfAllahSections } from "@/components/courses/names-of-allah-sections";
import { TarbiyaCourseSections } from "@/components/courses/tarbiya-course-sections";
import { CtaSection } from "@/components/home/cta-section";
import { HomeFooter } from "@/components/home/home-footer";
import { WhatsAppFloat } from "@/components/home/whatsapp-float";
import { getCourseBySlug } from "@/content/course-catalog";

type CourseDetailViewProps = {
  slug: string | undefined;
};

export default function CourseDetailView({ slug }: CourseDetailViewProps) {
  const course = getCourseBySlug(slug);

  if (!course) {
    return (
      <>
        <WhatsAppFloat />
        <CourseNotFound slug={slug} />
        <HomeFooter />
      </>
    );
  }

  if (course.specialization === "tarbiya") {
    return (
      <>
        <WhatsAppFloat />
        <TarbiyaCourseSections />
        <CoursesFeaturesSection />
        <CourseRelatedSection slug={course.id} />
        <CtaSection />
        <HomeFooter />
      </>
    );
  }

  if (course.specialization === "names-of-allah") {
    return (
      <>
        <WhatsAppFloat />
        <NamesOfAllahSections />
        <CoursesFeaturesSection />
        <CourseRelatedSection slug={course.id} />
        <CtaSection />
        <HomeFooter />
      </>
    );
  }

  return (
    <>
      <WhatsAppFloat />
      <CourseDetailHero course={course} />
      <CourseDetailContent course={course} />
      <CoursesFeaturesSection />
      <CourseRelatedSection slug={course.id} />
      <CtaSection />
      <HomeFooter />
    </>
  );
}