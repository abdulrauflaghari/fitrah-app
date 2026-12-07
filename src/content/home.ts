import type { Program } from "@/types";

export const homeHero = {
  arabicQuote: "فِطْرَةَ اللهِ الَّتِي فَطَر النَّاسَ عَلَيْها",
  title: "FITRAH ACADEMY",
  subtitle: "where your family learns the Quran online",
  description:
    "Structured online Quran classes, Arabic lessons, and Islamic education for kids and adults.",
  trustLine: "Trusted by 5,000+ parents",
  activeStudents: "12,450+",
};

export const achievements = [
  { label: "Complete Courses", value: "0+", icon: "/icons/icon-courses.svg" },
  { label: "Students", value: "0+", icon: "/icons/icon-students.svg" },
  { label: "Certified Teachers", value: "0+", icon: "/icons/icon-teachers.svg" },
  { label: "Parent\nRating", value: "0+", icon: "/svg/check-icon.svg" },
];

export const whyChoose = [
  {
    title: "Experts Azhari tutors",
    description: "mastering English and Arabic for everyone.",
    side: "left" as const,
    delay: "0s",
  },
  {
    title: "Uninterrupted Learning",
    description: "Premium Zoom classes ensuring a professional learning experience.",
    side: "right" as const,
    delay: "0s",
  },
  {
    title: "Proactive Monitoring",
    description: "Daily reports for Muslim kids online education.",
    side: "left" as const,
    delay: "0.08s",
  },
  {
    title: "Rapid Development",
    description: "Visible progress within 30 days.",
    side: "right" as const,
    delay: "0.08s",
  },
];

export const programs: (Program & { image: string; badge: string })[] = [
  {
    id: "quran-recitation",
    title: "Quran Recitation",
    image: "/images/quran-recitation.jpg",
    badge: "Beginner",
    benefits: [
      "Master Tajweed rules from basics",
      "Correct Arabic pronunciation",
      "Fluency building with certified tutors",
    ],
  },
  {
    id: "quran-memorization",
    title: "Quran Memorization",
    image: "/images/quran-memorization.jpg",
    badge: "Beginner",
    benefits: [
      "Personalized memorization plans",
      "Regular revision & milestone tracking",
      "Sanad certified instructors",
    ],
  },
  {
    id: "arabic",
    title: "Arabic Language",
    image: "/images/arabic-language.jpg",
    badge: "Beginner",
    benefits: [
      "Modern Standard Arabic (Fusha)",
      "Reading, writing, and conversation",
      "Interactive vocabulary games",
    ],
  },
  {
    id: "islamic-studies",
    title: "Islamic Studies",
    image: "/images/islamic-studies.jpg",
    badge: "Beginner",
    benefits: [
      "Seerah, Adab (Etiquette), and Aqeedah",
      "Tailored for Western contexts",
      "Character building & morals",
    ],
  },
  {
    id: "mental-math",
    title: "Mental Math",
    image: "/images/mental-math.jpg",
    badge: "Beginner",
    benefits: [
      "Perform calculations quickly without a calculator",
      "Enhance focus, thinking, and memory skills",
      "Boost confidence with noticeable progress in a short time",
    ],
  },
  {
    id: "educational-support",
    title: "Educational Support",
    image: "/images/educational-support.jpg",
    badge: "Beginner",
    benefits: [
      "Personalized plans for learning difficulties",
      "Simplified explanations and interactive exercises",
      "Improve understanding, focus, and skill development",
      "Build self-confidence step by step",
    ],
  },
];

export const methodologySteps = [
  {
    title: "Learn",
    description:
      "Initial placement tests to create a personalized islamic education.",
    icon: "/svg/icon-learn.svg",
    delay: "0s",
  },
  {
    title: "Reflect",
    description:
      "Live sessions using premium technology for focused learning.",
    icon: "/svg/icon-reflect.svg",
    delay: "0.1s",
  },
  {
    title: "Connect",
    description: "Instant performance feedback sent to parents",
    icon: "/svg/icon-connect.svg",
    delay: "0.2s",
  },
  {
    title: "Apply",
    description: "Monthly reviews and exams to ensure long term quran.",
    icon: "/svg/icon-apply.svg",
    delay: "0.3s",
  },
];

export const testimonials = [
  {
    name: "Aisha Rahman",
    role: "Mother of 2",
    quote:
      "My child's Quran reading improved so much in just a few weeks. The teachers are patient and very supportive.",
    avatar: "/images/avatar-aisha.png",
    delay: "0s",
  },
  {
    name: "Omar Hassan",
    role: "Father of 3",
    quote:
      "Fitrah made it easy for our family to stay consistent with learning. The flexibility fits perfectly into our schedule.",
    avatar: "/images/avatar-omar.png",
    delay: "0.08s",
  },
  {
    name: "Fatima Ali",
    role: "Mother of 1",
    quote:
      "I love how the lessons combine Quran, Arabic, and values. My kids are more engaged than ever before.",
    avatar: "/images/avatar-fatima.png",
    delay: "0.16s",
  },
];

export const homePricingPlans = [
  {
    id: "monthly",
    name: "Monthly Plan",
    frequency: "Full Month Support",
    price: "$270",
    period: "/ month",
    featured: false,
  },
  {
    id: "basic",
    name: "Basic Plan",
    frequency: "1 Day / Week",
    price: "$40",
    period: "/ month",
    featured: true,
  },
  {
    id: "dual",
    name: "Dual Plan",
    frequency: "2 Days / Week",
    price: "$80",
    period: "/ month",
    featured: false,
  },
];

export const planFeatures = [
  "Live one-on-one classes with certified teachers",
  "Quran, Arabic, and Islamic studies lessons",
  "Flexible scheduling designed for busy families",
];