"use client";

import Image from "next/image";
import Link from "next/link";
import type { CatalogCourse } from "@/content/course-catalog";
import { courseFeatures, coursesHero } from "@/content/courses";
import { sessionDurations } from "@/content/pricing";
import { cn } from "@/lib/utils";
import { useMountReveal } from "@/hooks/use-mount-reveal";

type CourseDetailContentProps = {
  course: CatalogCourse;
};

const curriculumFeature = courseFeatures.find(
  (feature) => feature.title === "Structured Curriculum",
);

export function CourseDetailContent({ course }: CourseDetailContentProps) {
  const ready = useMountReveal();

  return (
    <section
      className="course-detail-content"
      aria-labelledby="course-overview-heading"
    >
      <div className="course-detail-container">
        <div
          className={cn(
            "course-detail-fadeUp course-detail-stack",
            ready && "course-detail-show",
          )}
        >
          <article className="course-detail-panel" aria-labelledby="course-overview-heading">
            <h2 id="course-overview-heading" className="course-detail-heading">
              Course overview
            </h2>
            <div className="course-detail-layout">
              <div className="course-detail-media">
                {course.kind === "core" && course.image ? (
                  <div className="course-detail-imageWrap">
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 560px"
                      priority
                    />
                    {course.badge ? (
                      <span className="programs-badge">{course.badge}</span>
                    ) : null}
                  </div>
                ) : course.icon ? (
                  <div className="course-detail-iconWrap">
                    <Image
                      src={course.icon}
                      alt=""
                      width={56}
                      height={48}
                      className="object-contain"
                    />
                    {course.age ? (
                      <p className="course-detail-age">{course.age}</p>
                    ) : null}
                  </div>
                ) : null}
              </div>
              <div className="course-detail-copy">
                <p className="course-detail-description">{course.summary}</p>
                {course.kind === "enrichment" && course.age ? (
                  <p className="course-detail-meta">
                    Suggested audience: <strong>{course.age}</strong>
                  </p>
                ) : null}
                {course.kind === "core" && course.badge ? (
                  <p className="course-detail-meta">
                    Level label: <strong>{course.badge}</strong>
                  </p>
                ) : null}
              </div>
            </div>
          </article>

          <article
            className="course-detail-panel"
            aria-labelledby="course-objectives-heading"
          >
            <h2 id="course-objectives-heading" className="course-detail-subheading">
              Learning objectives
            </h2>
            {course.benefits.length > 0 ? (
              <ul className="course-detail-list">
                {course.benefits.map((benefit) => (
                  <li key={benefit}>
                    <span className="programs-check" aria-hidden>
                      ✓
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="course-detail-placeholder">
                Detailed learning objectives for this program are awaiting client
                confirmation. The overview above reflects the published description.
              </p>
            )}
          </article>

          <article
            className="course-detail-panel"
            aria-labelledby="course-curriculum-heading"
          >
            <h2 id="course-curriculum-heading" className="course-detail-subheading">
              Curriculum
            </h2>
            {curriculumFeature ? (
              <p className="course-detail-description">{curriculumFeature.description}</p>
            ) : null}
            <p className="course-detail-placeholder">
              A lesson-by-lesson syllabus for {course.title} is awaiting client
              confirmation. Contact us for a tailored curriculum overview.
            </p>
          </article>

          <article
            className="course-detail-panel"
            aria-labelledby="course-schedule-heading"
          >
            <h2 id="course-schedule-heading" className="course-detail-subheading">
              Schedules
            </h2>
            <p className="course-detail-description">{coursesHero.description}</p>
            <p className="course-detail-meta">
              Available session lengths on our pricing plans:{" "}
              <strong>{sessionDurations.join(", ")}</strong>.
            </p>
            <p className="course-detail-placeholder">
              Exact days, times, and weekly frequency for {course.title} are awaiting
              client confirmation. Flexible scheduling is arranged with our team.
            </p>
          </article>

          <article
            className="course-detail-panel course-detail-enroll"
            aria-labelledby="course-enroll-heading"
          >
            <h2 id="course-enroll-heading" className="course-detail-subheading">
              Enrollment
            </h2>
            <p className="course-detail-description">
              Start by contacting Fitrah Academy. Our team helps you find the right
              program for your child and can send a personalised curriculum overview.
            </p>
            <p className="course-detail-placeholder">
              Program-specific fees and enrollment steps for {course.title} are awaiting
              client confirmation. Current plan options are listed on Pricing.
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
      </div>
    </section>
  );
}