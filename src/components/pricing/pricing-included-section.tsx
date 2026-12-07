import Image from "next/image";
import { includedFeatures, includedSection } from "@/content/pricing";

const inc = "IncludedSection-module__pftKRa";

export function PricingIncludedSection() {
  return (
    <section
      className={`${inc}__section`}
      aria-labelledby="included-heading"
    >
      <div className={`${inc}__container`}>
        <div className={`${inc}__heading`}>
          <h2
            id="included-heading"
            className={`${inc}__title ${inc}__show`}
          >
            {includedSection.title}
          </h2>
          <p
            className={`${inc}__subtitle ${inc}__show`}
            style={{ transitionDelay: "0.1s" }}
          >
            {includedSection.subtitle}
          </p>
        </div>

        <div className={`${inc}__grid`}>
          {includedFeatures.map((feature) => (
            <div
              key={feature.title}
              className={`${inc}__card ${inc}__show`}
              style={{ transitionDelay: feature.delay }}
            >
              <div className={`${inc}__cardHeader`}>
                <Image
                  src={feature.icon}
                  alt=""
                  width={32}
                  height={32}
                  className={`${inc}__icon`}
                />
                <h3 className={`${inc}__cardTitle`}>{feature.title}</h3>
              </div>
              <p className={`${inc}__cardDescription`}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}