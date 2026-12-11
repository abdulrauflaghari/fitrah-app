"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HomeNavbar } from "@/components/home/home-navbar";
import {
  getActiveTarbiyaModules,
  tarbiyaCourseMeta,
  tarbiyaEnrollmentOptions,
  tarbiyaModules,
  type TarbiyaEnrollmentType,
  type TarbiyaModule,
  type TarbiyaSession,
} from "@/content/tarbiya";
import { cn } from "@/lib/utils";
import { useMountReveal } from "@/hooks/use-mount-reveal";

export function TarbiyaCourseSections() {
  const ready = useMountReveal();
  const activeModules = useMemo(() => getActiveTarbiyaModules(), []);
  const [selectedModuleId, setSelectedModuleId] = useState(
    activeModules[0]?.id ?? "",
  );
  const [selectedSessionId, setSelectedSessionId] = useState(
    activeModules[0]?.sessions[0]?.id ?? "",
  );
  const [enrollmentType, setEnrollmentType] =
    useState<TarbiyaEnrollmentType>("with-regular-classes");

  const selectedModule =
    activeModules.find((module) => module.id === selectedModuleId) ?? null;
  const selectedSession =
    selectedModule?.sessions.find((session) => session.id === selectedSessionId) ??
    selectedModule?.sessions[0] ??
    null;

  const inactiveCount = tarbiyaModules.filter((module) => !module.isActive).length;
  const enrollmentNote =
    tarbiyaEnrollmentOptions.find((option) => option.id === enrollmentType)
      ?.scheduleNote ?? "Schedule pending confirmation.";

  function selectModule(module: TarbiyaModule) {
    if (!module.isActive) {
      return;
    }
    setSelectedModuleId(module.id);
    setSelectedSessionId(module.sessions[0]?.id ?? "");
  }

  return (
    <>
      <section
        className="relative flex min-h-[min(100dvh,720px)] w-full flex-col rounded-b-[32px] sm:min-h-[560px]"
        aria-label="Kids Tarbiya hero"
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
                {tarbiyaCourseMeta.title}
              </h1>
              <p className="mt-4 text-[15px] leading-[150%] text-neutral-100 sm:text-[17px]">
                {tarbiyaCourseMeta.summary}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="inline-flex min-h-11 items-center rounded-full border border-gold/60 bg-gold/15 px-4 text-sm font-semibold text-neutral-50">
                  {tarbiyaCourseMeta.ageLabel}
                </span>
                <span className="inline-flex min-h-11 items-center rounded-full border border-gold/60 bg-gold/15 px-4 text-sm font-semibold text-neutral-50">
                  {tarbiyaCourseMeta.sessionCount} sessions
                </span>
                <span className="inline-flex min-h-11 items-center rounded-full border border-gold/60 bg-gold/15 px-4 text-sm font-semibold text-neutral-50">
                  {tarbiyaCourseMeta.sessionDuration}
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

      <section className="course-detail-content" aria-labelledby="tarbiya-modules-heading">
        <div className="course-detail-container course-detail-stack">
          <article className="course-detail-panel">
            <h2 id="tarbiya-modules-heading" className="course-detail-heading">
              Full course plan
            </h2>
            <p className="course-detail-description text-center">
              {tarbiyaCourseMeta.moduleCount} modules · {tarbiyaCourseMeta.sessionCount}{" "}
              sessions · {tarbiyaCourseMeta.sessionDuration}
            </p>
            <ol className="tarbiya-planList">
              {tarbiyaModules.map((module) => (
                <li key={module.id} className="tarbiya-planItem">
                  <div>
                    <p className="tarbiya-planTitle">
                      Module {module.order}: {module.title}
                    </p>
                    <p className="tarbiya-planMeta">
                      {module.sessionRangeLabel} · {module.focusTopics.join(", ")}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "tarbiya-planBadge",
                      module.isActive
                        ? "tarbiya-planBadgeOn"
                        : "tarbiya-planBadgeOff",
                    )}
                  >
                    {module.isActive ? "Active" : "Inactive"}
                  </span>
                </li>
              ))}
            </ol>
          </article>

          <article className="course-detail-panel">
            <h2 className="course-detail-subheading">Enrollment module selection</h2>
            <p className="course-detail-description">
              Only active modules appear here. Inactive modules stay hidden from
              selection and cannot be chosen.
            </p>
            <div className="tarbiya-moduleGrid">
              {activeModules.map((module) => {
                const selected = module.id === selectedModuleId;
                return (
                  <button
                    key={module.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => selectModule(module)}
                    className={cn(
                      "tarbiya-moduleCard tarbiya-moduleCardAvailable",
                      selected && "tarbiya-moduleCardActive",
                    )}
                  >
                    <span className="tarbiya-moduleOrder">Module {module.order}</span>
                    <span className="tarbiya-moduleTitle">{module.title}</span>
                    <span className="tarbiya-moduleRange">{module.sessionRangeLabel}</span>
                    <span className="tarbiya-moduleStatus">Open for enrollment</span>
                  </button>
                );
              })}
            </div>
            {inactiveCount > 0 ? (
              <p className="course-detail-placeholder">
                {inactiveCount} of {tarbiyaModules.length} modules are inactive (
                <code>isActive: false</code>) and stay hidden from enrollment selection.
                Full course plan still lists {tarbiyaCourseMeta.sessionCount} sessions across{" "}
                {tarbiyaCourseMeta.moduleCount} modules.
              </p>
            ) : null}
          </article>

          {selectedModule && selectedSession ? (
            <article className="course-detail-panel" aria-labelledby="tarbiya-sessions-heading">
              <h2 id="tarbiya-sessions-heading" className="course-detail-subheading">
                {selectedModule.title} · sessions
              </h2>
              <p className="course-detail-meta">
                Focus: {selectedModule.focusTopics.join(" · ")}
              </p>
              <div className="tarbiya-sessionTabs" role="tablist" aria-label="Sessions">
                {selectedModule.sessions.map((session) => (
                  <button
                    key={session.id}
                    type="button"
                    role="tab"
                    aria-selected={session.id === selectedSession.id}
                    className={cn(
                      "tarbiya-sessionTab",
                      session.id === selectedSession.id && "tarbiya-sessionTabActive",
                    )}
                    onClick={() => setSelectedSessionId(session.id)}
                  >
                    Session {session.sessionNumber}
                  </button>
                ))}
              </div>
              <SessionDetail session={selectedSession} />
            </article>
          ) : (
            <article className="course-detail-panel">
              <p className="course-detail-placeholder">
                No active modules are available for enrollment selection.
              </p>
            </article>
          )}

          <article className="course-detail-panel" aria-labelledby="tarbiya-enroll-heading">
            <h2 id="tarbiya-enroll-heading" className="course-detail-subheading">
              Enrollment types
            </h2>
            <div className="tarbiya-enrollGrid" role="radiogroup" aria-label="Enrollment type">
              {tarbiyaEnrollmentOptions.map((option) => (
                <label
                  key={option.id}
                  className={cn(
                    "tarbiya-enrollOption",
                    enrollmentType === option.id && "tarbiya-enrollOptionActive",
                  )}
                >
                  <input
                    type="radio"
                    name="tarbiya-enrollment"
                    value={option.id}
                    checked={enrollmentType === option.id}
                    onChange={() => setEnrollmentType(option.id)}
                    className="sr-only"
                  />
                  <span className="tarbiya-enrollLabel">{option.label}</span>
                </label>
              ))}
            </div>
            <p className="course-detail-placeholder">{enrollmentNote}</p>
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

function SessionDetail({ session }: { session: TarbiyaSession }) {
  const fields = [
    { label: "Topic", value: session.topic },
    { label: "Value / Tag", value: session.valueTag },
    { label: "We'll Explore", value: session.wellExplore },
    { label: "Big Takeaway", value: session.bigTakeaway },
    { label: "Fun Activity", value: session.funActivity },
    { label: "Quran References", value: session.quranReferences },
    { label: "Hadith References", value: session.hadithReferences },
  ];

  return (
    <div className="tarbiya-sessionDetail">
      <h3 className="tarbiya-sessionTopic">
        Session {session.sessionNumber}: {session.topic}
      </h3>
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
    </div>
  );
}