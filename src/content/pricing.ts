/**
 * Pricing page + home carousel data (matches fitrah-academy.com).
 */

export const FEE_TO_BE_ANNOUNCED = "Fee to be announced" as const;

export const pricingHero = {
  title: "Nurturing Invest in Your Spiritual Growth",
  description:
    "Simple, transparent pricing for every learner. Whether you prefer group dynamics or personal mentorship, we have a path for you.",
  scrollLabel: "Explore Our Pricing",
};

export const sessionDurations = ["30 Minutes", "45 Minutes", "1 Hour"] as const;

export type SessionDuration = (typeof sessionDurations)[number];

export const planFeatures = [
  "Live one-on-one classes with certified teachers",
  "Quran, Arabic, and Islamic studies lessons",
  "Flexible scheduling designed for busy families",
];

export type PricingPagePlan = {
  id: string;
  name: string;
  frequency: string;
  badge: string;
  description: string;
  features: string[];
  prices: Record<SessionDuration, string>;
  enrollmentHref: string;
  enrollmentLabel: string;
};

/** Seven plans from the live Fitrah pricing carousel. */
export const pricingPagePlans: PricingPagePlan[] = [
  {
    id: "monthly",
    name: "Monthly Plan",
    frequency: "Full Month Support",
    badge: "Popular",
    description:
      "Full-month support with flexible session length. Ideal for consistent daily progress.",
    features: planFeatures,
    prices: {
      "30 Minutes": "$150",
      "45 Minutes": "$210",
      "1 Hour": "$270",
    },
    enrollmentHref: "/contact",
    enrollmentLabel: "Enroll",
  },
  {
    id: "basic",
    name: "Basic Plan",
    frequency: "1 Day / Week",
    badge: "Popular",
    description:
      "One focused session each week — a gentle start for busy families.",
    features: planFeatures,
    prices: {
      "30 Minutes": "$20",
      "45 Minutes": "$30",
      "1 Hour": "$40",
    },
    enrollmentHref: "/contact",
    enrollmentLabel: "Enroll",
  },
  {
    id: "dual",
    name: "Dual Plan",
    frequency: "2 Days / Week",
    badge: "Popular",
    description:
      "Two days each week to build steady rhythm without overload.",
    features: planFeatures,
    prices: {
      "30 Minutes": "$40",
      "45 Minutes": "$60",
      "1 Hour": "$80",
    },
    enrollmentHref: "/contact",
    enrollmentLabel: "Enroll",
  },
  {
    id: "silver",
    name: "Silver Plan",
    frequency: "3 Days / Week",
    badge: "Popular",
    description:
      "Three weekly sessions for stronger retention and faster progress.",
    features: planFeatures,
    prices: {
      "30 Minutes": "$60",
      "45 Minutes": "$90",
      "1 Hour": "$120",
    },
    enrollmentHref: "/contact",
    enrollmentLabel: "Enroll",
  },
  {
    id: "gold",
    name: "Gold Plan",
    frequency: "4 Days / Week",
    badge: "Popular",
    description:
      "Four days each week for serious learners ready to push ahead.",
    features: planFeatures,
    prices: {
      "30 Minutes": "$80",
      "45 Minutes": "$120",
      "1 Hour": "$160",
    },
    enrollmentHref: "/contact",
    enrollmentLabel: "Enroll",
  },
  {
    id: "premium",
    name: "Premium Plan",
    frequency: "5 Days / Week",
    badge: "Popular",
    description:
      "Five weekly sessions — near-daily practice with certified teachers.",
    features: planFeatures,
    prices: {
      "30 Minutes": "$100",
      "45 Minutes": "$150",
      "1 Hour": "$200",
    },
    enrollmentHref: "/contact",
    enrollmentLabel: "Enroll",
  },
  {
    id: "complete",
    name: "Complete Plan",
    frequency: "6 Days / Week",
    badge: "Popular",
    description:
      "Six days each week for maximum immersion and rapid growth.",
    features: planFeatures,
    prices: {
      "30 Minutes": "$120",
      "45 Minutes": "$180",
      "1 Hour": "$240",
    },
    enrollmentHref: "/contact",
    enrollmentLabel: "Enroll",
  },
];

export const pricingSectionCopy = {
  title: "Pricing Plans",
  subtitle: "Choose a plan that fits your family's schedule",
};

export const includedSection = {
  title: "What's Included in Every Plan",
  subtitle:
    "We believe quality Islamic education should be accessible. All our students get access to these core features designed to enhance your learning journey.",
};

export const includedFeatures = [
  {
    title: "Certified Al-Azhar Instructors",
    description:
      "Engaging lessons that encourage participation and critical thinking.",
    icon: "/svg/icon-certified.svg",
    delay: "0s",
  },
  {
    title: "Flexible Schedule (24/7 Access)",
    description: "Teachers who are both scholars and compassionate guides.",
    icon: "/svg/icon-group.svg",
    delay: "0.08s",
  },
  {
    title: "Interactive Quranic Tools",
    description:
      "Interactive tools that make Quran learning engaging and effective.",
    icon: "/svg/icon-curriculum.svg",
    delay: "0.16s",
  },
  {
    title: "Holistic Islamic Development",
    description:
      "Focusing on spiritual, intellectual, and character growth.",
    icon: "/svg/icon-book.svg",
    delay: "0.24s",
  },
];
