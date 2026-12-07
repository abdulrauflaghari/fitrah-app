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

export const pricingPagePlans = [
  {
    name: "Basic Plan",
    frequency: "1 Day / Week",
    badge: "Popular",
    features: planFeatures,
    prices: { "30 Minutes": "$20", "45 Minutes": "$30", "1 Hour": "$40" },
  },
  {
    name: "Dual Plan",
    frequency: "2 Days / Week",
    badge: "Popular",
    features: planFeatures,
    prices: { "30 Minutes": "$40", "45 Minutes": "$60", "1 Hour": "$80" },
  },
  {
    name: "Silver Plan",
    frequency: "3 Days / Week",
    badge: "Popular",
    features: planFeatures,
    prices: { "30 Minutes": "$60", "45 Minutes": "$90", "1 Hour": "$120" },
  },
  {
    name: "Gold Plan",
    frequency: "4 Days / Week",
    badge: "Popular",
    features: planFeatures,
    prices: { "30 Minutes": "$80", "45 Minutes": "$120", "1 Hour": "$160" },
  },
  {
    name: "Premium Plan",
    frequency: "5 Days / Week",
    badge: "Popular",
    features: planFeatures,
    prices: { "30 Minutes": "$100", "45 Minutes": "$150", "1 Hour": "$200" },
  },
  {
    name: "Complete Plan",
    frequency: "6 Days / Week",
    badge: "Popular",
    features: planFeatures,
    prices: { "30 Minutes": "$120", "45 Minutes": "$180", "1 Hour": "$240" },
  },
  {
    name: "Monthly Plan",
    frequency: "Full Month Support",
    badge: "Popular",
    features: planFeatures,
    prices: { "30 Minutes": "$150", "45 Minutes": "$210", "1 Hour": "$270" },
  },
];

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
    icon: "/svg/icon-book.svg",
    delay: "0s",
  },
  {
    title: "Flexible Schedule (24/7 Access)",
    description: "Teachers who are both scholars and compassionate guides.",
    icon: "/svg/icon-book.svg",
    delay: "0.1s",
  },
  {
    title: "Interactive Quranic Tools",
    description:
      "Interactive tools that make Quran learning engaging and effective.",
    icon: "/svg/icon-book.svg",
    delay: "0.2s",
  },
  {
    title: "Holistic Islamic Development",
    description:
      "Focusing on spiritual, intellectual, and character growth.",
    icon: "/svg/icon-book.svg",
    delay: "0.3s",
  },
];