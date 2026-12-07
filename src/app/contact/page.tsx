import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/contact-section";
import { HomeFooter } from "@/components/home/home-footer";
import { WhatsAppFloat } from "@/components/home/whatsapp-float";

export const metadata: Metadata = {
  title: {
    absolute:
      "Contact Us | Fitrah Academy – Start Your Child's Islamic Journey",
  },
  description: "Learn Quran Online",
};

export default function ContactPage() {
  return (
    <>
      <WhatsAppFloat />
      <ContactSection />
      <HomeFooter />
    </>
  );
}