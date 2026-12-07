export type NavItem = {
  label: string;
  href: string;
};

export type Program = {
  id: string;
  title: string;
  benefits: string[];
};

export type PricingPlan = {
  id: string;
  name: string;
  subtitle: string;
  priceLabel: string;
  popular?: boolean;
  features: string[];
};

export type Teacher = {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageSrc?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};