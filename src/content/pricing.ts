import type { PricingPlan } from "@/types";

export const pricingHero = {
  title: "Invest in Your Spiritual Growth",
  description:
    "Simple, transparent pricing for every learner. Whether you prefer group dynamics or personal mentorship, we have a path for you.",
};

export const sessionDurations = ["30 Minutes", "45 Minutes", "1 Hour"] as const;

export const pricingPlans: PricingPlan[] = [
  {
    id: "monthly",
    name: "Monthly Plan",
    subtitle: "Full Month Support",
    priceLabel: "$270/ month",
    popular: true,
    features: [
      "Live one-on-one classes with certified teachers",
      "Quran, Arabic, and Islamic studies lessons",
      "Flexible scheduling designed for busy families",
    ],
  },
  {
    id: "basic",
    name: "Basic Plan",
    subtitle: "1 Day / Week",
    priceLabel: "$40/ month",
    popular: true,
    features: [
      "Live one-on-one classes with certified teachers",
      "Quran, Arabic, and Islamic studies lessons",
      "Flexible scheduling designed for busy families",
    ],
  },
  {
    id: "dual",
    name: "Dual Plan",
    subtitle: "2 Days / Week",
    priceLabel: "$80/ month",
    popular: true,
    features: [
      "Live one-on-one classes with certified teachers",
      "Quran, Arabic, and Islamic studies lessons",
      "Flexible scheduling designed for busy families",
    ],
  },
];

export const includedFeatures = [
  {
    title: "Certified Al-Azhar Instructors",
    description:
      "Engaging lessons that encourage participation and critical thinking.",
  },
  {
    title: "Flexible Schedule (24/7 Access)",
    description: "Teachers who are both scholars and compassionate guides.",
  },
  {
    title: "Interactive Quranic Tools",
    description:
      "Interactive tools that make Quran learning engaging and effective.",
  },
  {
    title: "Holistic Islamic Development",
    description:
      "Focusing on spiritual, intellectual, and character growth.",
  },
];