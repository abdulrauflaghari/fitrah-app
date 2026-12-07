import Image from "next/image";
import { philosophy } from "@/content/about";

export function PhilosophySection() {
  return (
    <section className="philosophy-section" aria-labelledby="philosophy-heading">
      <div className="philosophy-pattern" aria-hidden>
        <Image src="/svg/hero-pattern.svg" alt="" fill className="object-cover" />
      </div>
      <div className="philosophy-container">
        <div className="philosophy-heading">
          <h2
            id="philosophy-heading"
            className="philosophy-title philosophy-textShow"
          >
            {philosophy.title}
          </h2>
          <p
            className="philosophy-subtitle philosophy-textShow"
            style={{ transitionDelay: "0.1s" }}
          >
            {philosophy.subtitle}
          </p>
        </div>

        <div className="philosophy-grid">
          {philosophy.items.map((item) => (
            <div
              key={item.title}
              className={`philosophy-card ${
                item.side === "left" ? "philosophy-showLeft" : "philosophy-showRight"
              }`}
            >
              <div className="philosophy-cardInner">
                <div className="philosophy-cardHeader">
                  <Image src={item.icon} alt={item.title} width={48} height={48} />
                  <h3 className="philosophy-cardTitle">{item.title}</h3>
                </div>
                <div className="philosophy-cardDescription">
                  {"descriptionHtml" in item && item.descriptionHtml ? (
                    <p dangerouslySetInnerHTML={{ __html: item.descriptionHtml }} />
                  ) : (
                    <p>{item.description}</p>
                  )}
                </div>
                <div className="philosophy-cardTag">
                  <span className="philosophy-tag philosophy-tagShow">{item.tag}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}