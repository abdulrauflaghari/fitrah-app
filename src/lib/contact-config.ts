import { siteConfig, socialLinks as rawSocialLinks } from "@/content/navigation";

export const CONTACT_PENDING =
  "Pending confirmation — awaiting client details." as const;

/** Digits-only WhatsApp destination from centralized site config. */
export function getWhatsAppNumber(): string {
  return siteConfig.whatsapp.replace(/\D/g, "");
}

export function getWhatsAppUrl(prefillMessage?: string): string {
  const base = `https://wa.me/${getWhatsAppNumber()}`;
  if (!prefillMessage) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(prefillMessage)}`;
}

export function getMailtoUrl(): string {
  return `mailto:${siteConfig.contactEmail}`;
}

export function getPhoneTelUrl(): string {
  return `tel:${siteConfig.phone.replace(/\s+/g, "")}`;
}

/**
 * Contact channels for the Contact page.
 * Street-level address is not in site config — shown as pending.
 */
export const contactDisplayChannels = [
  {
    id: "email",
    title: "Official email",
    value: siteConfig.contactEmail,
    href: getMailtoUrl(),
    note: "We usually reply within 24 hours.",
    icon: "/icons/icon-email.svg",
    delay: "0s",
  },
  {
    id: "whatsapp",
    title: "WhatsApp",
    value: siteConfig.phone,
    href: getWhatsAppUrl(),
    note: "Message our team on WhatsApp.",
    icon: "/icons/social-whatsapp.svg",
    delay: "0.06s",
  },
  {
    id: "phone",
    title: "Contact phone",
    value: siteConfig.phone,
    href: getPhoneTelUrl(),
    note: "Call or message during support hours (hours pending confirmation).",
    icon: "/icons/icon-phone.svg",
    delay: "0.12s",
  },
  {
    id: "address",
    title: "Academy address",
    value: siteConfig.location,
    href: undefined as string | undefined,
    note: `Full street address: ${CONTACT_PENDING}`,
    icon: "/icons/icon-location.svg",
    delay: "0.18s",
  },
] as const;

/** Social links with WhatsApp / Gmail derived from siteConfig (no invented numbers). */
export const contactSocialLinks = rawSocialLinks.map((link) => {
  if (link.label === "WhatsApp") {
    return { ...link, href: getWhatsAppUrl() };
  }
  if (link.label === "Gmail") {
    return { ...link, href: getMailtoUrl() };
  }
  return link;
});

export function isEmailJsConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY &&
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID &&
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  );
}