export const contactHero = {
  titleBefore: "Start your child's",
  titleHighlight: "Islamic journey",
  titleAfter: "today.",
  description:
    "Our team is here to guide you through finding the perfect program for your child. Whether you're interested in Quran reading, Hifz, or Arabic, we're just a message away.",
};

export const contactChannels = [
  {
    id: "email",
    title: "Email Us",
    value: "fitrahacademy100@gmail.com",
    note: "We usually reply within 24 hours.",
    icon: "/icons/icon-email.svg",
    delay: "0s",
  },
  {
    id: "phone",
    title: "Student Success Team",
    value: "+201044142473",
    note: "24 / 7 support for parents and students.",
    icon: "/icons/icon-phone.svg",
    delay: "0.08s",
  },
  {
    id: "hq",
    title: "Global HQ",
    value: "Cairo, Egypt",
    note: "Serving students in US, UK, CA, AU",
    icon: "/icons/icon-location.svg",
    delay: "0.16s",
  },
];

export const contactFormCopy = {
  heading: "Request Information",
  subheading:
    "Fill out the form below and we'll send you a tailored curriculum overview.",
  submitLabel: "Get Your Free Info Pack →",
  submitLoading: "Sending...",
  successTitle: "Request Sent!",
  successMessage:
    "We've received your information and will send your personalised curriculum overview within 24 hours.",
  successAnother: "Submit another request",
  errorMessage:
    "Something went wrong. Please try again or email us directly.",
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
  { value: "other", label: "Other" },
];

export const interestOptions = [
  { value: "", label: "What program are you interested in?" },
  { value: "quran", label: "Quran Recitation" },
  { value: "hifz", label: "Quran Memorization" },
  { value: "arabic", label: "Arabic Language" },
  { value: "islamic", label: "Islamic Studies" },
  { value: "mental", label: "Mental Math" },
  { value: "educational", label: "Educational Support" },
  { value: "all", label: "All Programs" },
];

export const childAgeOptions = [
  { value: "", label: "Select age..." },
  ...Array.from({ length: 12 }, (_, i) => {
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
  interest: string;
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
  extra: "",
};