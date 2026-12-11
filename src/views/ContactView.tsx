import { ContactSection } from "@/components/contact/contact-section";
import { HomeFooter } from "@/components/home/home-footer";
import { WhatsAppFloat } from "@/components/home/whatsapp-float";

export default function ContactView() {
  return (
    <>
      <WhatsAppFloat />
      <ContactSection />
      <HomeFooter />
    </>
  );
}