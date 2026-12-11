"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CatalogCourse } from "@/content/course-catalog";
import { HomeNavbar } from "@/components/home/home-navbar";
import { cn } from "@/lib/utils";
import { useMountReveal } from "@/hooks/use-mount-reveal";

type CourseDetailHeroProps = {
  course: CatalogCourse;
};

export function CourseDetailHero({ course }: CourseDetailHeroProps) {
  const ready = useMountReveal();
  const label =
    course.kind === "core"
      ? course.badge ?? "Core program"
      : course.age ?? "Enrichment program";

  return (
    <section
      className="relative flex min-h-[min(100dvh,720px)] w-full flex-col rounded-b-[32px] sm:min-h-[560px]"
      aria-label="Course hero"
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

        <div className="flex flex-grow items-center">
          <div className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-8 md:px-12 min-[1200px]:px-[120px] min-[1200px]:py-14">
            <MotionWrap ready={ready}>
              <p className="text-sm font-semibold tracking-wide text-gold uppercase">
                {course.kind === "core" ? "Core program" : "Enrichment program"}
              </p>
              <h1 className="mt-3 max-w-[900px] text-[32px] leading-[120%] font-bold text-neutral-50 sm:text-[40px] md:text-[48px]">
                {course.title}
              </h1>
              <p className="mt-4 max-w-[720px] text-[15px] leading-[150%] text-neutral-100 sm:text-[17px]">
                {course.summary}
              </p>
              <span className="mt-6 inline-flex min-h-11 items-center rounded-full border border-gold/60 bg-gold/15 px-4 text-sm font-semibold text-neutral-50">
                {label}
              </span>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-gold px-6 text-sm font-bold text-primary transition-transform hover:scale-[1.02]"
                >
                  Contact us
                </Link>
                <Link
                  href="/courses"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-gold/70 px-6 text-sm font-semibold text-neutral-50 transition-colors hover:bg-gold/10"
                >
                  All courses
                </Link>
              </div>
            </MotionWrap>
          </div>
        </div>
      </div>
    </section>
  );
}

function MotionWrap({
  ready,
  children,
}: {
  ready: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "hero-fadeUp flex max-w-4xl flex-col",
        ready && "hero-show",
      )}
    >
      {children}
    </div>
  );
}