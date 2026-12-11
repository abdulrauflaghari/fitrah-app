import Image from "next/image";
import Link from "next/link";
import type { CatalogCourse } from "@/content/course-catalog";

type EnrichmentCourseCardProps = {
  course: Pick<CatalogCourse, "id" | "title" | "age" | "icon" | "summary">;
  delay?: string;
};

export function EnrichmentCourseCard({ course, delay = "0s" }: EnrichmentCourseCardProps) {
  return (
    <Link
      href={`/courses/${course.id}`}
      className="enrichment-card enrichment-show block no-underline"
      style={{ transitionDelay: delay }}
      aria-label={`View ${course.title} course details`}
    >
      <div className="enrichment-cardHeader">
        {course.icon ? (
          <Image
            src={course.icon}
            alt=""
            width={36}
            height={32}
            className="enrichment-icon"
          />
        ) : null}
        <div className="enrichment-cardHeaderText">
          <h3 className="enrichment-cardTitle">{course.title}</h3>
          {course.age ? <span className="enrichment-cardAge">{course.age}</span> : null}
        </div>
      </div>
      <p className="enrichment-cardDescription">{course.summary}</p>
    </Link>
  );
}