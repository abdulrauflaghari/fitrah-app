/**
 * Content barrel — keep copy/data here so Strapi (or another CMS) can replace
 * these modules later without rewriting UI components.
 *
 * Prefer importing from specific files when names collide (e.g. PENDING, planFeatures).
 */
export * from "./navigation";
export * from "./about";
export * from "./courses";
export * from "./course-catalog";
export * from "./faq";
export * from "./contact";
export * from "./site-meta";

export {
  homeHero,
  achievements,
  whyChoose,
  programs,
  methodologySteps,
  testimonials,
  homePricingPlans,
} from "./home";

export {
  FEE_TO_BE_ANNOUNCED,
  pricingHero,
  sessionDurations,
  pricingPagePlans,
  pricingSectionCopy,
  includedSection,
  includedFeatures,
  planFeatures,
} from "./pricing";

export {
  tarbiyaCourseMeta,
  tarbiyaEnrollmentOptions,
  tarbiyaModules,
  getActiveTarbiyaModules,
  getTarbiyaModuleById,
  getTarbiyaSession,
} from "./tarbiya";

export {
  namesOfAllahCourseMeta,
  namesOfAllahSessions,
  getNameOfAllahById,
} from "./names-of-allah";