import Image from "next/image";
import { methodologySteps } from "@/content/home";

export function MethodologySection() {
  return (
    <section className="w-full bg-cream pt-24" aria-labelledby="methodology-heading">
      <div className="mx-auto flex max-w-[1192px] flex-col items-center gap-12 px-6 md:px-12 lg:px-[120px]">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2
            id="methodology-heading"
            className="method-fadeUp method-show text-[48px] leading-[120%] font-bold text-neutral-500"
          >
            Our Methodology
          </h2>
          <p
            className="method-fadeUp method-show text-[22px] leading-[150%] text-neutral-400"
            style={{ transitionDelay: "0.1s" }}
          >
            A structured learning journey designed to ensure consistent progress and deep
            understanding.
          </p>
        </div>

        <div className="method-grid">
          {methodologySteps.map((step) => (
            <div
              key={step.title}
              className="method-card method-show"
              style={{ transitionDelay: step.delay }}
            >
              <Image
                src="/svg/hero-pattern.svg"
                alt=""
                fill
                className="method-pattern"
                aria-hidden
              />
              <div className="method-innerBorder" />
              <div className="method-content">
                <div className="method-iconWrapper">
                  <Image
                    src={step.icon}
                    alt={step.title}
                    width={128}
                    height={128}
                    className="method-icon"
                  />
                </div>
                <h3 className="method-title">{step.title}</h3>
                <p className="method-description">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}