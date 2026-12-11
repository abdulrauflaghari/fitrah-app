import { courseCatalog } from "@/content/course-catalog";
import { EnrichmentCourseCard } from "@/components/courses/enrichment-course-card";

const enrichmentCourses = courseCatalog.filter(
  (course) => course.kind === "enrichment",
);

const enrichmentDelays = ["0s", "0.08s", "0.16s"] as const;

export function EnrichmentSection() {
  return (
    <section className="enrichment-section" aria-labelledby="enrichment-heading">
      <div className="enrichment-container">
        <div className="enrichment-heading">
          <h2 id="enrichment-heading" className="enrichment-title enrichment-show">
            Enrichment Programs
          </h2>
          <p
            className="enrichment-subtitle enrichment-show"
            style={{ transitionDelay: "0.1s" }}
          >
            Supplementary courses to inspire love and understanding.
          </p>
        </div>

        <div className="enrichment-grid">
          {enrichmentCourses.map((program, index) => (
            <EnrichmentCourseCard
              key={program.id}
              course={program}
              delay={enrichmentDelays[index] ?? "0s"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}