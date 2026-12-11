"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HomeNavbar } from "@/components/home/home-navbar";
import {
  namesOfAllahCourseMeta,
  namesOfAllahSessions,
  type NameOfAllahSession,
} from "@/content/names-of-allah";
import { cn } from "@/lib/utils";
import { useMountReveal } from "@/hooks/use-mount-reveal";

export function NamesOfAllahSections() {
  const ready = useMountReveal();
  const [selectedId, setSelectedId] = useState(namesOfAllahSessions[0]?.id ?? "");
  const selected =
    namesOfAllahSessions.find((item) => item.id === selectedId) ??
    namesOfAllahSessions[0] ??
    null;

  return (
    <>
      <section
        className="relative flex min-h-[min(100dvh,720px)] w-full flex-col rounded-b-[32px] sm:min-h-[560px]"
        aria-label="Names of Allah hero"
      >
        <div className="absolute inset-0 z-0 overflow-hidden rounded-b-[32px] [background:linear-gradient(149.79deg,#034845,#0f302e_50%,#1c4e4c)]">
          <div className="absolute -top-[200px] -right-[200px] h-[600px] w-[600px] rounded-full border border-[rgba(162,156,123,0.25)]" />
          <div className="absolute -bottom-[100px] -left-[100px] h-[300px] w-[300px] rounded-full border border-[rgba(162,156,123,0.25)]" />
        </div>
        <div className="absolute inset-0 z-[1]" aria-hidden>
          <Image src="/svg/hero-pattern.svg" alt="" fill className="object-cover" />
        </div>
        <div className="relative z-10 flex w-full flex-grow flex-col">
          <HomeNavbar />
          <div className="mx-auto flex w-full max-w-[1280px] flex-grow items-center px-4 py-10 sm:px-8 md:px-12 min-[1200px]:px-[120px]">
            <div
              className={cn(
                "hero-fadeUp flex max-w-3xl flex-col",
                ready && "hero-show",
              )}
            >
              <p className="text-sm font-semibold tracking-wide text-gold uppercase">
                Specialized course
              </p>
              <h1 className="mt-3 text-[32px] leading-[120%] font-bold text-neutral-50 sm:text-[44px]">
                {namesOfAllahCourseMeta.title}
              </h1>
              <p
                className="mt-3 font-[family-name:var(--font-amiri)] text-[28px] text-gold sm:text-[36px]"
                lang="ar"
                dir="rtl"
              >
                أسماء الله الحسنى
              </p>
              <p className="mt-4 text-[15px] leading-[150%] text-neutral-100 sm:text-[17px]">
                {namesOfAllahCourseMeta.summary}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="inline-flex min-h-11 items-center rounded-full border border-gold/60 bg-gold/15 px-4 text-sm font-semibold text-neutral-50">
                  {namesOfAllahCourseMeta.audienceLabel}
                </span>
                <span className="inline-flex min-h-11 items-center rounded-full border border-gold/60 bg-gold/15 px-4 text-sm font-semibold text-neutral-50">
                  {namesOfAllahCourseMeta.nameCount} names
                </span>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-gold px-6 text-sm font-bold text-primary"
                >
                  Contact us
                </Link>
                <Link
                  href="/courses"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-gold/70 px-6 text-sm font-semibold text-neutral-50"
                >
                  All courses
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="course-detail-content" aria-labelledby="names-list-heading">
        <div className="course-detail-container course-detail-stack">
          <article className="course-detail-panel">
            <h2 id="names-list-heading" className="course-detail-heading">
              Names of Allah
            </h2>
            <p className="course-detail-description text-center">
              Select a name to view the session fields. Meanings, Quran counts, and duas
              stay marked pending until supplied materials are added.
            </p>
            <div className="names-grid">
              {namesOfAllahSessions.map((item) => {
                const selectedName = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selectedName}
                    onClick={() => setSelectedId(item.id)}
                    className={cn(
                      "names-card",
                      selectedName && "names-cardActive",
                    )}
                  >
                    <span
                      className="names-arabic font-[family-name:var(--font-amiri)]"
                      lang="ar"
                      dir="rtl"
                    >
                      {item.arabicName}
                    </span>
                    <span className="names-latin">{item.name}</span>
                    <span className="names-order">Session {item.order}</span>
                  </button>
                );
              })}
            </div>
          </article>

          {selected ? <NameSessionDetail session={selected} /> : null}

          <article className="course-detail-panel course-detail-enroll">
            <h2 className="course-detail-subheading">Enrollment</h2>
            <p className="course-detail-description">
              Ask our team about joining this Names of Allah course for kids and adults.
              Program-specific fees and schedules are pending confirmation.
            </p>
            <div className="course-detail-actions">
              <Link href="/contact" className="course-detail-ctaPrimary">
                Request enrollment info
              </Link>
              <Link href="/pricing" className="course-detail-ctaSecondary">
                View pricing plans
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

function NameSessionDetail({ session }: { session: NameOfAllahSession }) {
  const fields = [
    { label: "Name of Allah", value: session.name },
    { label: "Meaning", value: session.meaning },
    { label: "Times mentioned in Quran", value: session.timesMentionedInQuran },
    {
      label: "How Allah is described in light of that name",
      value: session.howAllahIsDescribed,
    },
    { label: "How we can live by it", value: session.howWeCanLiveByIt },
    { label: "Short related dua", value: session.shortRelatedDua },
  ];

  return (
    <article className="course-detail-panel" aria-labelledby="name-detail-heading">
      <h2 id="name-detail-heading" className="course-detail-subheading">
        Session {session.order}
      </h2>
      <p
        className="names-detailArabic font-[family-name:var(--font-amiri)]"
        lang="ar"
        dir="rtl"
      >
        {session.arabicName}
      </p>
      <p className="names-detailLatin">{session.name}</p>
      <dl className="tarbiya-fieldList">
        {fields.map((field) => (
          <div key={field.label} className="tarbiya-field">
            <dt>{field.label}</dt>
            <dd
              className={
                field.value.startsWith("Pending confirmation")
                  ? "course-detail-placeholder tarbiya-fieldPending"
                  : undefined
              }
            >
              {field.value}
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}