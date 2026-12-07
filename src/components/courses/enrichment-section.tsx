import Image from "next/image";
import { enrichmentPrograms } from "@/content/courses";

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
          {enrichmentPrograms.map((program) => (
            <article
              key={program.id}
              className="enrichment-card enrichment-show"
              style={{ transitionDelay: program.delay }}
            >
              <div className="enrichment-cardHeader">
                <Image
                  src={program.icon}
                  alt=""
                  width={36}
                  height={32}
                  className="enrichment-icon"
                />
                <div className="enrichment-cardHeaderText">
                  <h3 className="enrichment-cardTitle">{program.title}</h3>
                  <span className="enrichment-cardAge">{program.age}</span>
                </div>
              </div>
              <p className="enrichment-cardDescription">{program.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}