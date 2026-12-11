import Image from "next/image";
import Link from "next/link";
import type { CatalogCourse } from "@/content/course-catalog";

type ProgramCourseCardProps = {
  course: Pick<
    CatalogCourse,
    "id" | "title" | "image" | "badge" | "benefits"
  >;
  delay?: string;
  className?: string;
};

export function ProgramCourseCard({
  course,
  delay = "0s",
  className = "",
}: ProgramCourseCardProps) {
  const href = `/courses/${course.id}`;

  return (
    <Link
      href={href}
      className={`programs-card programs-show block no-underline ${className}`.trim()}
      style={{ transitionDelay: delay }}
      aria-label={`View ${course.title} course details`}
    >
      <div className="programs-imageWrapper">
        {course.image ? (
          <Image
            src={course.image}
            alt=""
            fill
            className="programs-cardImg"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 516px"
          />
        ) : null}
        {course.badge ? (
          <span className="programs-badge">{course.badge}</span>
        ) : null}
      </div>
      <div className="programs-content">
        <h3 className="programs-title">{course.title}</h3>
        <ul className="programs-features">
          {course.benefits.map((benefit) => (
            <li key={benefit}>
              <span className="programs-check">✓</span>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}