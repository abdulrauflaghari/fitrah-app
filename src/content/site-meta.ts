import { contactHero } from "@/content/contact";
import { getCourseBySlug } from "@/content/course-catalog";
import { siteConfig } from "@/content/navigation";
import { pricingHero } from "@/content/pricing";

export type RouteMeta = {
  title: string;
  description: string;
};

const metaByPath: Record<string, RouteMeta> = {
  "/": {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description:
      "Structured online Quran classes, Arabic lessons, and Islamic education for kids and adults. Trusted by 5,000+ parents.",
  },
  "/about": {
    title: `About | ${siteConfig.name}`,
    description:
      "Fitrah Academy provides authentic, structured Islamic education that fits the lives of Muslim families around the world.",
  },
  "/courses": {
    title: `Courses | ${siteConfig.name}`,
    description:
      "Explore Fitrah Academy Quran, Arabic, and Islamic learning programs with certified tutors, structured curriculum, and enrichment courses.",
  },
  "/pricing": {
    title: `Pricing | ${siteConfig.name}`,
    description: pricingHero.description,
  },
  "/contact": {
    title: `Contact | ${siteConfig.name}`,
    description: contactHero.description,
  },
};

/** CMS-ready page metadata resolver (titles + descriptions). */
export function resolveRouteMeta(pathname: string): RouteMeta {
  if (metaByPath[pathname]) {
    return metaByPath[pathname];
  }

  const courseMatch = pathname.match(/^\/courses\/([^/]+)$/);
  if (courseMatch) {
    const course = getCourseBySlug(courseMatch[1]);
    if (course) {
      return {
        title: `${course.title} | ${siteConfig.name}`,
        description: course.summary,
      };
    }
    return {
      title: `Course not found | ${siteConfig.name}`,
      description: "This course is not listed in our catalog yet.",
    };
  }

  return {
    title: `Page not found | ${siteConfig.name}`,
    description: siteConfig.tagline,
  };
}

export const defaultOpenGraph = {
  siteName: siteConfig.name,
  type: "website" as const,
  locale: "en_US",
};