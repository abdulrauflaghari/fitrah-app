"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { HomeNavbar } from "@/components/home/home-navbar";
import {
  childAgeOptions,
  childCountOptions,
  contactFormCopy,
  contactHero,
  countryOptions,
  getTarbiyaModuleOptions,
  initialContactForm,
  interestOptions,
  TARBIYA_INTEREST_VALUE,
  type ContactFormState,
} from "@/content/contact";
import {
  contactDisplayChannels,
  contactSocialLinks,
  isEmailJsConfigured,
} from "@/lib/contact-config";
import { cn } from "@/lib/utils";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d][\d\s\-().]{6,}$/;

const fieldBase =
  "w-full px-4 bg-[#f5f5f5] border rounded-[8px] text-[14px] text-neutral-500 outline-none transition-all shadow-[0px_4px_6px_-4px_rgba(6,78,59,0.1),0px_10px_15px_-3px_rgba(6,78,59,0.1)] focus:shadow-[0px_6px_10px_-4px_rgba(6,78,59,0.15),0px_15px_25px_-3px_rgba(6,78,59,0.15)] focus:-translate-y-[1px] disabled:opacity-50 disabled:cursor-not-allowed";
const inputHeight = "h-[44px]";
const textareaClass = `${fieldBase} h-[160px] resize-none py-3`;

type FieldErrors = Record<string, string>;
type Touched = Record<string, boolean>;
type SubmitMode = "emailjs" | "demo";

function childCountValue(childNumber: string): number {
  if (childNumber === "4+") return 4;
  return parseInt(childNumber, 10) || 0;
}

function validateForm(form: ContactFormState): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.parentName.trim()) {
    errors.parentName = "Please enter the parent's name.";
  } else if (form.parentName.trim().split(/\s+/).length < 2) {
    errors.parentName = "Please enter both first and last name.";
  }
  if (!form.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!form.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (!PHONE_PATTERN.test(form.phone.trim())) {
    errors.phone =
      "Please enter a valid phone number (include country code if possible).";
  }
  if (!form.childNumber) {
    errors.childNumber = "Please select the number of children.";
  }
  if (!form.country) {
    errors.country = "Please select your country.";
  }
  const count = childCountValue(form.childNumber);
  for (let i = 0; i < count; i++) {
    if (!form.childrenData[i]?.age) {
      errors[`childAge_${i}`] =
        count === 1
          ? "Please select your child's age."
          : `Please select Child ${i + 1}'s age.`;
    }
  }
  if (!form.interest) {
    errors.interest = "Please select a primary interest / program.";
  }
  if (form.interest === TARBIYA_INTEREST_VALUE && !form.tarbiyaModule) {
    errors.tarbiyaModule = "Please select an active Tarbiya module.";
  }
  return errors;
}

function borderClass(
  fieldKey: string,
  touched: Touched,
  errors: FieldErrors,
): string {
  if (touched[fieldKey] && errors[fieldKey]) return "border-red-400";
  if (touched[fieldKey] && !errors[fieldKey]) return "border-green-400";
  return "border-neutral-100";
}

function FieldGroup({
  label,
  id,
  error,
  optional,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col gap-1">
      <label htmlFor={id} className="text-[12px] text-neutral-400">
        {label}
        {optional ? (
          <span className="text-neutral-300"> (optional)</span>
        ) : (
          <span className="text-red-400" aria-hidden>
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {error ? (
        <span className="mt-0.5 text-[11px] text-red-500" role="alert">
          {error}
        </span>
      ) : null}
    </div>
  );
}

function ContactHeadline() {
  return (
    <>
      <h1 className="contact-headline mb-4 text-[28px] leading-tight font-bold text-gold md:text-[32px] lg:text-[40px]">
        {contactHero.titleBefore}{" "}
        <span className="text-white">{contactHero.titleHighlight}</span>{" "}
        {contactHero.titleAfter}
      </h1>
      <p className="contact-subheadline text-base leading-normal text-neutral-100 lg:text-lg">
        {contactHero.description}
      </p>
    </>
  );
}

function ChannelRow({
  channel,
}: {
  channel: (typeof contactDisplayChannels)[number];
}) {
  const valueNode = channel.href ? (
    <a
      href={channel.href}
      className="text-[14px] font-semibold text-white underline-offset-2 hover:underline"
      {...(channel.href.startsWith("http")
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {channel.value}
    </a>
  ) : (
    <div className="text-[14px] font-semibold text-white">{channel.value}</div>
  );

  return (
    <div
      className="contact-contactItem flex items-center gap-4"
      style={{ transitionDelay: channel.delay }}
    >
      <div className="contact-iconCircle">
        <Image src={channel.icon} alt="" width={20} height={20} />
      </div>
      <div>
        <b className="text-[16px] text-white">{channel.title}</b>
        {valueNode}
        <div className="text-[12px] text-neutral-100">{channel.note}</div>
      </div>
    </div>
  );
}

function SocialRow() {
  return (
    <div className="mt-6">
      <p className="mb-3 text-[14px] font-bold text-white">Social media</p>
      <div className="flex flex-wrap gap-3">
        {contactSocialLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith("mailto:") ? undefined : "_blank"}
            rel={
              item.href.startsWith("mailto:")
                ? undefined
                : "noopener noreferrer"
            }
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-gold/50 bg-gold/10 p-2 transition-transform hover:scale-105"
            aria-label={item.label}
          >
            <Image src={item.icon} alt="" width={18} height={18} />
          </a>
        ))}
      </div>
    </div>
  );
}

function Spinner() {
  return (
    <svg
      className="h-5 w-5 animate-spin text-primary"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

async function submitViaEmailJs(form: ContactFormState) {
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  if (!publicKey || !serviceId || !templateId) {
    throw new Error("Email service not configured");
  }

  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: {
        parent_name: form.parentName,
        email: form.email,
        phone: form.phone,
        country: form.country,
        children_count: form.childNumber,
        children_ages: form.childrenData.map((c) => c.age).join(", "),
        children_names: form.childrenData.map((c) => c.name).join(", "),
        interest: form.interest,
        tarbiya_module: form.tarbiyaModule || "n/a",
        extra: form.extra,
      },
    }),
  });

  if (!response.ok) {
    throw new Error("Submit failed");
  }
}

export function ContactSection() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<ContactFormState>(initialContactForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Touched>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [submitMode, setSubmitMode] = useState<SubmitMode>("demo");
  const emailJsReady = isEmailJsConfigured();
  const tarbiyaModuleOptions = useMemo(() => getTarbiyaModuleOptions(), []);
  const showTarbiyaModule = form.interest === TARBIYA_INTEREST_VALUE;

  useEffect(() => {
    const planName = searchParams.get("name");
    const duration = searchParams.get("duration");
    const price = searchParams.get("price");
    if (!planName && !duration && !price) return;

    const parts = [
      planName ? `Plan: ${planName}` : null,
      duration ? `Session length: ${duration}` : null,
      price ? `Listed fee: ${price} / month` : null,
    ].filter(Boolean);

    setForm((prev) => ({
      ...prev,
      extra: prev.extra.trim()
        ? prev.extra
        : `Enrollment interest — ${parts.join(" · ")}`,
    }));
  }, [searchParams]);

  const updateField = (key: keyof ContactFormState, value: string) => {
    setForm((prev) => {
      let next: ContactFormState = { ...prev, [key]: value };
      if (key === "childNumber") {
        const count = childCountValue(value);
        next = {
          ...next,
          childrenData: Array.from({ length: count }, (_, i) => ({
            name: prev.childrenData[i]?.name ?? "",
            age: prev.childrenData[i]?.age ?? "",
          })),
        };
      }
      if (key === "interest" && value !== TARBIYA_INTEREST_VALUE) {
        next = { ...next, tarbiyaModule: "" };
      }
      if (touched[key as string]) {
        setErrors(validateForm(next));
      }
      return next;
    });
  };

  const updateChild = (index: number, field: "name" | "age", value: string) => {
    const touchKey = field === "name" ? `childName_${index}` : `childAge_${index}`;
    setForm((prev) => {
      const childrenData = prev.childrenData.map((child, i) =>
        i === index ? { ...child, [field]: value } : child,
      );
      const next = { ...prev, childrenData };
      if (touched[touchKey]) {
        setErrors(validateForm(next));
      }
      return next;
    });
  };

  const markTouched = (key: string) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    setForm((current) => {
      setErrors(validateForm(current));
      return current;
    });
  };

  const handleSubmit = async () => {
    const count = childCountValue(form.childNumber);
    const allTouched: Touched = {
      parentName: true,
      email: true,
      phone: true,
      childNumber: true,
      country: true,
      interest: true,
      tarbiyaModule: true,
      extra: true,
    };
    for (let i = 0; i < count; i++) {
      allTouched[`childName_${i}`] = true;
      allTouched[`childAge_${i}`] = true;
    }
    setTouched(allTouched);
    const nextErrors = validateForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("loading");
    try {
      if (emailJsReady) {
        await submitViaEmailJs(form);
        setSubmitMode("emailjs");
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 450));
        setSubmitMode("demo");
      }
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const resetForm = () => {
    setForm(initialContactForm);
    setErrors({});
    setTouched({});
    setStatus("idle");
    setSubmitMode("demo");
  };

  const childCount = childCountValue(form.childNumber);
  const loading = status === "loading";

  const childLabel = (index: number) =>
    childCount === 1 ? "Child" : `Child ${index + 1}`;

  return (
    <section className="contact-section relative mb-24 flex min-h-[100dvh] w-full flex-col overflow-hidden rounded-b-[32px] bg-primary">
      <div className="contact-pattern" aria-hidden>
        <Image src="/svg/hero-pattern.svg" alt="" fill className="object-cover" />
      </div>

      <div className="contact-contentWrapper relative z-10 flex w-full flex-col">
        <HomeNavbar embedContactInNav />

        <div className="contact-main flex flex-1 items-center px-6 py-12 md:px-12 lg:px-[120px]">
          <div className="contact-container mx-auto flex w-full max-w-[1192px] flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-16">
            <div className="contact-mobileHeader block w-full text-center lg:hidden">
              <ContactHeadline />
            </div>

            <div className="contact-leftColumn hidden flex-1 flex-col gap-10 lg:flex lg:max-w-[400px]">
              <ContactHeadline />
              <div className="contact-contactList">
                {contactDisplayChannels.map((channel) => (
                  <ChannelRow key={channel.id} channel={channel} />
                ))}
              </div>
              <SocialRow />
            </div>

            <div className="contact-formCard flex w-full max-w-[600px] flex-col gap-4 rounded-3xl bg-white p-6 shadow-[0_8px_32px_rgba(0,0,0,0.15)] md:p-8 lg:max-w-[670px] lg:flex-1">
              {status === "success" ? (
                <div className="contact-successContainer">
                  <div className="contact-successIcon">
                    <svg
                      width="36"
                      height="36"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden
                    >
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="#16a34a"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-[22px] font-bold text-neutral-500">
                      {contactFormCopy.successTitle}
                    </h2>
                    <p className="mx-auto mt-2 max-w-[360px] text-[14px] leading-[160%] text-neutral-400">
                      Thank you,{" "}
                      <strong>{form.parentName.split(/\s+/)[0]}</strong>.{" "}
                      {submitMode === "emailjs"
                        ? contactFormCopy.successMessageEmail
                        : contactFormCopy.successMessageDemo}
                    </p>
                    {submitMode === "demo" ? (
                      <p className="mx-auto mt-3 max-w-[360px] rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[12px] leading-[150%] text-amber-800">
                        No permanent enrollment was stored. Configure EmailJS
                        public env vars to enable real email delivery.
                      </p>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="cursor-pointer text-[13px] text-primary underline underline-offset-2"
                  >
                    {contactFormCopy.successAnother}
                  </button>
                </div>
              ) : (
                <>
                  <div>
                    <h2 className="text-[24px] font-bold text-neutral-500">
                      {contactFormCopy.heading}
                    </h2>
                    <p className="mt-1 text-[13px] text-neutral-400">
                      {contactFormCopy.subheading}
                    </p>
                    {!emailJsReady ? (
                      <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[12px] leading-[150%] text-amber-800">
                        {contactFormCopy.demoBanner}
                      </p>
                    ) : null}
                  </div>

                  {status === "error" ? (
                    <div className="contact-errorBanner" role="alert">
                      <span className="text-[13px] text-red-600">
                        {contactFormCopy.errorMessage}
                      </span>
                    </div>
                  ) : null}

                  <div className="flex flex-col gap-4">
                    <div className="contact-rowTwoCols">
                      <FieldGroup
                        label="Parent's Name"
                        id="parentName"
                        error={touched.parentName ? errors.parentName : undefined}
                      >
                        <input
                          id="parentName"
                          name="parentName"
                          autoComplete="name"
                          placeholder="First and last name"
                          disabled={loading}
                          className={cn(
                            fieldBase,
                            inputHeight,
                            borderClass("parentName", touched, errors),
                          )}
                          value={form.parentName}
                          onChange={(e) => updateField("parentName", e.target.value)}
                          onBlur={() => markTouched("parentName")}
                        />
                      </FieldGroup>
                      <FieldGroup
                        label="Email Address"
                        id="email"
                        error={touched.email ? errors.email : undefined}
                      >
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="email@address.com"
                          disabled={loading}
                          className={cn(
                            fieldBase,
                            inputHeight,
                            borderClass("email", touched, errors),
                          )}
                          value={form.email}
                          onChange={(e) => updateField("email", e.target.value)}
                          onBlur={() => markTouched("email")}
                        />
                      </FieldGroup>
                    </div>

                    <FieldGroup
                      label="Phone Number"
                      id="phone"
                      error={touched.phone ? errors.phone : undefined}
                    >
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+20 104 414 2473"
                        disabled={loading}
                        className={cn(
                          fieldBase,
                          inputHeight,
                          borderClass("phone", touched, errors),
                        )}
                        value={form.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        onBlur={() => markTouched("phone")}
                      />
                    </FieldGroup>

                    <div className="contact-rowTwoCols">
                      <FieldGroup
                        label="Number of children"
                        id="childNumber"
                        error={
                          touched.childNumber ? errors.childNumber : undefined
                        }
                      >
                        <select
                          id="childNumber"
                          name="childNumber"
                          disabled={loading}
                          className={cn(
                            fieldBase,
                            inputHeight,
                            borderClass("childNumber", touched, errors),
                          )}
                          value={form.childNumber}
                          onChange={(e) =>
                            updateField("childNumber", e.target.value)
                          }
                          onBlur={() => markTouched("childNumber")}
                        >
                          {childCountOptions.map((opt) => (
                            <option key={opt.value || "empty"} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </FieldGroup>
                      <FieldGroup
                        label="Country"
                        id="country"
                        error={touched.country ? errors.country : undefined}
                      >
                        <select
                          id="country"
                          name="country"
                          disabled={loading}
                          className={cn(
                            fieldBase,
                            inputHeight,
                            borderClass("country", touched, errors),
                          )}
                          value={form.country}
                          onChange={(e) => updateField("country", e.target.value)}
                          onBlur={() => markTouched("country")}
                        >
                          {countryOptions.map((opt) => (
                            <option key={opt.value || "empty"} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </FieldGroup>
                    </div>

                    {form.childNumber
                      ? Array.from({ length: childCount }, (_, index) => (
                          <div key={index} className="contact-rowTwoCols">
                            <FieldGroup
                              label={`${childLabel(index)}'s Name`}
                              id={`childName-${index}`}
                              optional
                              error={
                                touched[`childName_${index}`]
                                  ? errors[`childName_${index}`]
                                  : undefined
                              }
                            >
                              <input
                                id={`childName-${index}`}
                                placeholder="Child's first name"
                                disabled={loading}
                                className={cn(
                                  fieldBase,
                                  inputHeight,
                                  borderClass(
                                    `childName_${index}`,
                                    touched,
                                    errors,
                                  ),
                                )}
                                value={form.childrenData[index]?.name ?? ""}
                                onChange={(e) =>
                                  updateChild(index, "name", e.target.value)
                                }
                                onBlur={() => markTouched(`childName_${index}`)}
                              />
                            </FieldGroup>
                            <FieldGroup
                              label={`${childLabel(index)}'s Age`}
                              id={`childAge-${index}`}
                              error={
                                touched[`childAge_${index}`]
                                  ? errors[`childAge_${index}`]
                                  : undefined
                              }
                            >
                              <select
                                id={`childAge-${index}`}
                                disabled={loading}
                                className={cn(
                                  fieldBase,
                                  inputHeight,
                                  borderClass(
                                    `childAge_${index}`,
                                    touched,
                                    errors,
                                  ),
                                )}
                                value={form.childrenData[index]?.age ?? ""}
                                onChange={(e) =>
                                  updateChild(index, "age", e.target.value)
                                }
                                onBlur={() => markTouched(`childAge_${index}`)}
                              >
                                {childAgeOptions.map((opt) => (
                                  <option
                                    key={opt.value || "empty"}
                                    value={opt.value}
                                  >
                                    {opt.label}
                                  </option>
                                ))}
                              </select>
                            </FieldGroup>
                          </div>
                        ))
                      : null}

                    <FieldGroup
                      label="Primary Interest / Program"
                      id="interest"
                      error={touched.interest ? errors.interest : undefined}
                    >
                      <select
                        id="interest"
                        name="interest"
                        disabled={loading}
                        className={cn(
                          fieldBase,
                          inputHeight,
                          borderClass("interest", touched, errors),
                        )}
                        value={form.interest}
                        onChange={(e) => updateField("interest", e.target.value)}
                        onBlur={() => markTouched("interest")}
                      >
                        {interestOptions.map((opt) => (
                          <option key={opt.value || "empty"} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </FieldGroup>

                    {showTarbiyaModule ? (
                      <FieldGroup
                        label="Selected Tarbiya Module"
                        id="tarbiyaModule"
                        error={
                          touched.tarbiyaModule
                            ? errors.tarbiyaModule
                            : undefined
                        }
                      >
                        <select
                          id="tarbiyaModule"
                          name="tarbiyaModule"
                          disabled={loading}
                          className={cn(
                            fieldBase,
                            inputHeight,
                            borderClass("tarbiyaModule", touched, errors),
                          )}
                          value={form.tarbiyaModule}
                          onChange={(e) =>
                            updateField("tarbiyaModule", e.target.value)
                          }
                          onBlur={() => markTouched("tarbiyaModule")}
                        >
                          {tarbiyaModuleOptions.map((opt) => (
                            <option key={opt.value || "empty"} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        <p className="mt-1 text-[11px] text-neutral-400">
                          {contactFormCopy.tarbiyaHint}
                        </p>
                      </FieldGroup>
                    ) : null}

                    <FieldGroup
                      label="Additional Notes"
                      id="extra"
                      optional
                      error={touched.extra ? errors.extra : undefined}
                    >
                      <textarea
                        id="extra"
                        name="extra"
                        placeholder="Anything else we should know?"
                        disabled={loading}
                        className={cn(
                          textareaClass,
                          borderClass("extra", touched, errors),
                        )}
                        value={form.extra}
                        onChange={(e) => updateField("extra", e.target.value)}
                        onBlur={() => markTouched("extra")}
                      />
                    </FieldGroup>
                  </div>

                  <div className="mt-4">
                    <button
                      type="button"
                      disabled={loading}
                      onClick={handleSubmit}
                      className="flex h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#f5f5f5] text-[16px] font-bold text-primary shadow-[0px_4px_6px_-4px_rgba(6,78,59,0.1),0px_10px_15px_-3px_rgba(6,78,59,0.1)] transition-all hover:-translate-y-[2px] hover:shadow-[0px_6px_10px_-4px_rgba(6,78,59,0.15),0px_15px_25px_-3px_rgba(6,78,59,0.15)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-none"
                    >
                      {loading ? (
                        <>
                          <Spinner />
                          {contactFormCopy.submitLoading}
                        </>
                      ) : (
                        contactFormCopy.submitLabel
                      )}
                    </button>
                  </div>
                </>
              )}
            </div>

            <div className="contact-mobileContact w-full lg:hidden">
              <div className="contact-contactListMobile">
                {contactDisplayChannels.map((channel) => (
                  <div key={channel.id} className="contact-contactItemMobile">
                    <div className="contact-iconCircle">
                      <Image src={channel.icon} alt="" width={20} height={20} />
                    </div>
                    <div>
                      <b className="text-[16px] text-white">{channel.title}</b>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          className="block text-[14px] font-semibold text-white"
                          {...(channel.href.startsWith("http")
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                        >
                          {channel.value}
                        </a>
                      ) : (
                        <div className="text-[14px] font-semibold text-white">
                          {channel.value}
                        </div>
                      )}
                      <div className="text-[12px] text-neutral-100">
                        {channel.note}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <SocialRow />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}