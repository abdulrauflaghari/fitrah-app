import { courseCatalog } from "@/content/course-catalog";
import { ProgramCourseCard } from "@/components/courses/program-course-card";

const specializedCourses = courseCatalog.filter(
  (course) => course.kind === "specialized",
);

export function SpecializedCoursesSection() {
  if (specializedCourses.length === 0) {
    return null;
  }

  return (
    <section
      className="specialized-section"
      aria-labelledby="specialized-courses-heading"
    >
      <div className="specialized-container">
        <div className="specialized-heading">
          <h2 id="specialized-courses-heading" className="specialized-title">
            Tarbiya &amp; Names of Allah
          </h2>
          <p className="specialized-subtitle">
            Structured character and remembrance programs with session-level outlines.
          </p>
        </div>
        <div className="programs-grid specialized-grid">
          {specializedCourses.map((course, index) => (
            <ProgramCourseCard
              key={course.id}
              course={course}
              delay={`${index * 0.08}s`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}