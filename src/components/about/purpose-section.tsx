import Image from "next/image";
import { purpose } from "@/content/about";

export function PurposeSection() {
  return (
    <section className="purpose-section" aria-labelledby="purpose-heading">
      <div className="purpose-container">
        <div className="purpose-heading">
          <h2 id="purpose-heading" className="purpose-title">
            {purpose.title}
          </h2>
          <p className="purpose-subtitle">{purpose.subtitle}</p>
        </div>

        <div className="purpose-grid">
          {[purpose.mission, purpose.vision].map((card, index) => (
            <div
              key={card.title}
              className="purpose-card purpose-show"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="purpose-cardInner">
                <div className="purpose-pattern">
                  <Image src="/svg/hero-pattern.svg" alt="" fill className="object-cover" />
                </div>
                <div className="purpose-innerBorder" />
                <div className="purpose-content">
                  <Image
                    src={card.icon}
                    alt={card.title}
                    width={132}
                    height={128}
                    className="purpose-icon"
                  />
                  <h3 className="purpose-cardTitle">{card.title}</h3>
                  <p className="purpose-description">{card.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}