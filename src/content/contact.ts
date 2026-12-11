import { courseCatalog } from "@/content/course-catalog";
import { getActiveTarbiyaModules } from "@/content/tarbiya";

export const contactHero = {
  titleBefore: "Start your child's",
  titleHighlight: "Islamic journey",
  titleAfter: "today.",
  description:
    "Our team is here to guide you through finding the perfect program for your child. Whether you're interested in Quran reading, Hifz, or Arabic, we're just a message away.",
};

/** @deprecated Prefer contactDisplayChannels from `@/lib/contact-config`. */
export { contactDisplayChannels as contactChannels } from "@/lib/contact-config";

export const contactFormCopy = {
  heading: "Enrollment / Request Information",
  subheading:
    "Fill out the form below and we'll help you find the right program for your child.",
  submitLabel: "Submit enrollment request →",
  submitLoading: "Sending...",
  successTitle: "Request received",
  successMessageEmail:
    "Thank you. Your request was sent through our email service. Our team will follow up using the contact details you provided.",
  successMessageDemo:
    "Thank you. This was a frontend demonstration only — your details were not permanently stored or emailed, because no enrollment submission service is configured in this environment.",
  successAnother: "Submit another request",
  errorMessage:
    "Something went wrong. Please try again or email us directly.",
  demoBanner:
    "Frontend demo: if EmailJS public keys are not set, valid submissions show a demo confirmation and are not permanently saved.",
  tarbiyaHint: "Select an active Tarbiya module. Inactive modules stay hidden.",
};

export const childCountOptions = [
  { value: "", label: "Select Number..." },
  { value: "1", label: "1" },
  { value: "2", label: "2" },
  { value: "3", label: "3" },
  { value: "4+", label: "4+" },
];

export const countryOptions = [
  { value: "", label: "Select country..." },
  { value: "uk", label: "United Kingdom" },
  { value: "us", label: "United States" },
  { value: "ca", label: "Canada" },
  { value: "au", label: "Australia" },
  { value: "eg", label: "Egypt" },
  { value: "other", label: "Other" },
];

/** Program interests from the course catalog + general options. */
export const interestOptions = [
  { value: "", label: "What program are you interested in?" },
  ...courseCatalog.map((course) => ({
    value: course.id,
    label: course.title,
  })),
  { value: "all", label: "All Programs / Not sure yet" },
];

export const TARBIYA_INTEREST_VALUE = "kids-tarbiya";

export function getTarbiyaModuleOptions() {
  return [
    { value: "", label: "Select Tarbiya module..." },
    ...getActiveTarbiyaModules().map((module) => ({
      value: module.id,
      label: `Module ${module.order}: ${module.title}`,
    })),
  ];
}

export const childAgeOptions = [
  { value: "", label: "Select age..." },
  ...Array.from({ length: 14 }, (_, i) => {
    const age = String(i + 5);
    return { value: age, label: age };
  }),
];

export type ChildFormData = { name: string; age: string };

export type ContactFormState = {
  parentName: string;
  email: string;
  phone: string;
  childNumber: string;
  country: string;
  childrenData: ChildFormData[];
  /** Primary interest / program (course id or "all"). */
  interest: string;
  /** Required when interest is Kids Tarbiya — active modules only. */
  tarbiyaModule: string;
  extra: string;
};

export const initialContactForm: ContactFormState = {
  parentName: "",
  email: "",
  phone: "",
  childNumber: "",
  country: "",
  childrenData: [],
  interest: "",
  tarbiyaModule: "",
  extra: "",
};