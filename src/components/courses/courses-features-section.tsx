import Image from "next/image";
import { courseFeatures } from "@/content/courses";

const fx = "FeaturesSection-module__BtyhhW";

export function CoursesFeaturesSection() {
  return (
    <section
      className={`${fx}__section`}
      aria-labelledby="courses-features-heading"
    >
      <div className={`${fx}__container`}>
        <h2 id="courses-features-heading" className="sr-only">
          Course highlights
        </h2>
        <div className={`${fx}__outerBorder`}>
          <div className={`${fx}__innerBorder`}>
            <div className={`${fx}__grid`}>
              {courseFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className={`${fx}__card ${fx}__show`}
                  style={{ transitionDelay: feature.delay }}
                >
                  <Image
                    src={feature.icon}
                    alt=""
                    width={40}
                    height={40}
                    className={`${fx}__icon`}
                  />
                  <h3 className={`${fx}__title`}>{feature.title}</h3>
                  <p className={`${fx}__description`}>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}