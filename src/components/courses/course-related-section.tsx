import { getRelatedCourses } from "@/content/course-catalog";
import { EnrichmentCourseCard } from "@/components/courses/enrichment-course-card";
import { ProgramCourseCard } from "@/components/courses/program-course-card";

type CourseRelatedSectionProps = {
  slug: string;
};

export function CourseRelatedSection({ slug }: CourseRelatedSectionProps) {
  const related = getRelatedCourses(slug, 3);

  if (related.length === 0) {
    return null;
  }

  const coreRelated = related.filter((course) => course.kind === "core");
  const enrichmentRelated = related.filter((course) => course.kind === "enrichment");

  return (
    <section className="course-related-section" aria-labelledby="related-courses-heading">
      <div className="course-related-container">
        <h2 id="related-courses-heading" className="course-related-title">
          Explore more programs
        </h2>
        {coreRelated.length > 0 ? (
          <div className="programs-grid course-related-grid">
            {coreRelated.map((course, index) => (
              <ProgramCourseCard
                key={course.id}
                course={course}
                delay={`${index * 0.08}s`}
              />
            ))}
          </div>
        ) : null}
        {enrichmentRelated.length > 0 ? (
          <div className="enrichment-grid course-related-enrichment">
            {enrichmentRelated.map((course, index) => (
              <EnrichmentCourseCard
                key={course.id}
                course={course}
                delay={`${index * 0.08}s`}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}