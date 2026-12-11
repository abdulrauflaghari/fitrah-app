import type { NavItem } from "@/types";

export const siteConfig = {
  name: "Fitrah Academy",
  tagline: "Online Quran, Arabic & Islamic Education",
  contactEmail: "fitrahacademy100@gmail.com",
  phone: "+201044142473",
  location: "Cairo, Egypt",
  whatsapp: "201044142473",
} as const;

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Pricing", href: "/pricing" },
];

export const footerCompanyLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Pricing", href: "/pricing" },
];

export const footerResourceLinks = [
  { label: "Community", href: "#" },
  { label: "Help Center", href: "#" },
  { label: "Parents Guide", href: "#" },
];

export const footerLegalLinks = [
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
];

export const socialLinks = [
  {
    label: "Facebook",
    href: "https://web.facebook.com/profile.php",
    icon: "/icons/social-facebook.svg",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: "/icons/social-instagram.svg",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/",
    icon: "/icons/social-tiktok.svg",
  },
  {
    label: "WhatsApp",
    href: `https://wa.me/${siteConfig.whatsapp}`,
    icon: "/icons/social-whatsapp.svg",
  },
  {
    label: "Gmail",
    href: `mailto:${siteConfig.contactEmail}`,
    icon: "/icons/social-gmail.svg",
  },
];