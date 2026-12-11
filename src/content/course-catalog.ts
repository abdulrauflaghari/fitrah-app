import { enrichmentPrograms } from "@/content/courses";
import { programs } from "@/content/home";
import { namesOfAllahCourseMeta } from "@/content/names-of-allah";
import { tarbiyaCourseMeta } from "@/content/tarbiya";

export type CourseKind = "core" | "enrichment" | "specialized";

export type CourseSpecialization = "tarbiya" | "names-of-allah";

export type CatalogCourse = {
  id: string;
  kind: CourseKind;
  title: string;
  badge?: string;
  age?: string;
  image?: string;
  icon?: string;
  benefits: string[];
  /** Used for metadata and enrichment body copy — sourced from existing content only. */
  summary: string;
  specialization?: CourseSpecialization;
};

export const courseCatalog: CatalogCourse[] = [
  ...programs.map((program) => ({
    id: program.id,
    kind: "core" as const,
    title: program.title,
    badge: program.badge,
    image: program.image,
    benefits: program.benefits,
    summary: program.benefits[0] ?? program.title,
  })),
  ...enrichmentPrograms.map((program) => ({
    id: program.id,
    kind: "enrichment" as const,
    title: program.title,
    age: program.age,
    icon: program.icon,
    benefits: [] as string[],
    summary: program.description,
  })),
  {
    id: tarbiyaCourseMeta.slug,
    kind: "specialized",
    specialization: "tarbiya",
    title: tarbiyaCourseMeta.title,
    age: tarbiyaCourseMeta.ageLabel,
    badge: "Ages 7–12",
    icon: "/svg/icon-book.svg",
    image: "/images/islamic-studies.jpg",
    benefits: [
      `${tarbiyaCourseMeta.moduleCount} modules`,
      `${tarbiyaCourseMeta.sessionCount} sessions`,
      tarbiyaCourseMeta.sessionDuration,
    ],
    summary: tarbiyaCourseMeta.summary,
  },
  {
    id: namesOfAllahCourseMeta.slug,
    kind: "specialized",
    specialization: "names-of-allah",
    title: namesOfAllahCourseMeta.title,
    age: namesOfAllahCourseMeta.audienceLabel,
    badge: "Kids & Adults",
    icon: "/svg/icon-dua.svg",
    image: "/images/quran-recitation.jpg",
    benefits: [
      `${namesOfAllahCourseMeta.nameCount} Names of Allah`,
      namesOfAllahCourseMeta.audienceLabel,
      "Meanings and duas filled as materials are supplied",
    ],
    summary: namesOfAllahCourseMeta.summary,
  },
];

export function getCourseBySlug(slug: string | undefined): CatalogCourse | null {
  if (!slug) {
    return null;
  }
  return courseCatalog.find((course) => course.id === slug) ?? null;
}

export function getAllCourseSlugs(): string[] {
  return courseCatalog.map((course) => course.id);
}

export function getRelatedCourses(
  slug: string,
  limit = 3,
): CatalogCourse[] {
  return courseCatalog.filter((course) => course.id !== slug).slice(0, limit);
}