/**
 * Pricing page demo data (Strapi-ready).
 * Fees are not client-confirmed — never invent dollar amounts here.
 */

export const FEE_TO_BE_ANNOUNCED = "Fee to be announced" as const;

export const pricingHero = {
  title: "Nurturing Invest in Your Spiritual Growth",
  description:
    "Simple, transparent pricing for every learner. Whether you prefer group dynamics or personal mentorship, we have a path for you.",
  scrollLabel: "Explore Our Pricing",
};

/** Existing session-length tabs on the pricing UI. Fees per length remain pending. */
export const sessionDurations = ["30 Minutes", "45 Minutes", "1 Hour"] as const;

export type SessionDuration = (typeof sessionDurations)[number];

/** Confirmed plan inclusions already used across the Fitrah site. */
export const planFeatures = [
  "Live one-on-one classes with certified teachers",
  "Quran, Arabic, and Islamic studies lessons",
  "Flexible scheduling designed for busy families",
];

export type PricingPagePlan = {
  id: string;
  name: string;
  frequency: string;
  /** Shown when a session length is confirmed; otherwise pending label. */
  classDurationConfirmed: boolean;
  /** Fallback when duration is not confirmed for this plan. */
  classDurationPendingLabel: string;
  description: string;
  features: string[];
  monthlyFee: string;
  badge: string;
  enrollmentHref: string;
  enrollmentLabel: string;
};

/**
 * Four Nazra options from Module F.
 * Monthly fees stay pending until the client confirms amounts.
 */
export const pricingPagePlans: PricingPagePlan[] = [
  {
    id: "nazra-2-days",
    name: "Nazra — 2 Days / Week",
    frequency: "2 Days / Week",
    classDurationConfirmed: false,
    classDurationPendingLabel: "Class duration pending confirmation",
    description:
      "Nazra option with classes two days each week. Exact timetable pending confirmation.",
    features: planFeatures,
    monthlyFee: FEE_TO_BE_ANNOUNCED,
    badge: "Nazra",
    enrollmentHref: "/contact",
    enrollmentLabel: "Enroll",
  },
  {
    id: "nazra-3-days",
    name: "Nazra — 3 Days / Week",
    frequency: "3 Days / Week",
    classDurationConfirmed: false,
    classDurationPendingLabel: "Class duration pending confirmation",
    description:
      "Nazra option with classes three days each week. Exact timetable pending confirmation.",
    features: planFeatures,
    monthlyFee: FEE_TO_BE_ANNOUNCED,
    badge: "Nazra",
    enrollmentHref: "/contact",
    enrollmentLabel: "Enroll",
  },
  {
    id: "nazra-5-days",
    name: "Nazra — 5 Days / Week",
    frequency: "5 Days / Week",
    classDurationConfirmed: false,
    classDurationPendingLabel: "Class duration pending confirmation",
    description:
      "Nazra option with classes five days each week. Exact timetable pending confirmation.",
    features: planFeatures,
    monthlyFee: FEE_TO_BE_ANNOUNCED,
    badge: "Nazra",
    enrollmentHref: "/contact",
    enrollmentLabel: "Enroll",
  },
  {
    id: "nazra-weekend",
    name: "Nazra — Weekend Classes",
    frequency: "Saturday and Sunday",
    classDurationConfirmed: false,
    classDurationPendingLabel: "Class duration pending confirmation",
    description:
      "Nazra weekend option with classes on Saturday and Sunday. Exact timetable pending confirmation.",
    features: planFeatures,
    monthlyFee: FEE_TO_BE_ANNOUNCED,
    badge: "Nazra",
    enrollmentHref: "/contact",
    enrollmentLabel: "Enroll",
  },
];

export const pricingSectionCopy = {
  title: "Nazra Pricing Plans",
  subtitle: "Choose a weekly rhythm that fits your family — fees to be announced",
  durationTabsNote:
    "Session length options below are for preference. Monthly fees are pending client confirmation for every length.",
  feeDisclaimer:
    "Actual monthly fees have not been confirmed by the client. Cards show “Fee to be announced” until amounts are approved.",
};

export const includedSection = {
  title: "What's Included in Every Plan",
  subtitle:
    "Core features already listed across Fitrah Academy programs. Additional inclusions will appear here once confirmed.",
};

/**
 * Included items drawn from existing Fitrah content (planFeatures + courses features).
 * No new policy promises invented for Module F.
 */
export const includedFeatures = [
  {
    title: "Certified Tutors",
    description:
      "Expert teachers vetted for both Islamic knowledge and their ability to connect with western youth.",
    icon: "/svg/icon-certified.svg",
    delay: "0s",
  },
  {
    title: "Live One-on-One Classes",
    description: planFeatures[0],
    icon: "/svg/icon-group.svg",
    delay: "0.08s",
  },
  {
    title: "Structured Curriculum",
    description:
      "A progressive path from basics to advanced levels with clear milestones and regular progress reports.",
    icon: "/svg/icon-curriculum.svg",
    delay: "0.16s",
  },
  {
    title: "Flexible Scheduling",
    description: planFeatures[2],
    icon: "/svg/icon-book.svg",
    delay: "0.24s",
  },
];