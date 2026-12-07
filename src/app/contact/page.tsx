import type { Metadata } from "next";
import { ContactPageSections } from "@/components/contact/contact-sections";

export const metadata: Metadata = {
  title: "Contact | Fitrah Academy",
  description: "Start your child's Islamic journey — contact our team.",
};

export default function ContactPage() {
  return <ContactPageSections />;
}