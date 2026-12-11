"use client";

import Image from "next/image";
import { useState } from "react";
import { homePricingPlans, planFeatures } from "@/content/home";

const durations = ["30 Minutes", "45 Minutes", "1 Hour"] as const;

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <circle cx="6" cy="6" r="5.5" stroke="#A29C7B" strokeWidth="1" />
      <path
        d="M3.5 6L5.2 7.8L8.5 4.5"
        stroke="#A29C7B"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlanCard({
  plan,
}: {
  plan: (typeof homePricingPlans)[0];
}) {
  return (
    <div
      className={
        plan.featured ? "pricing-card pricing-cardFeatured" : "pricing-card pricing-cardNormal"
      }
    >
      <span className="pricing-badge">Popular</span>
      <h3 className="pricing-cardTitle">{plan.name}</h3>
      <p className="pricing-frequency">{plan.frequency}</p>
      <ul className="pricing-features">
        {planFeatures.map((feature) => (
          <li key={feature} className="pricing-featureItem">
            <CheckIcon />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="pricing-priceWrapper pricing-priceWrapperPending">
        <span className="pricing-price pricing-pricePending">{plan.price}</span>
        <span className="pricing-pricePeriod">{plan.period}</span>
      </div>
    </div>
  );
}

export function PricingSection() {
  const [activeDuration, setActiveDuration] = useState(2);
  const [activeIndex, setActiveIndex] = useState(1);

  const featuredPlan = homePricingPlans[activeIndex] ?? homePricingPlans[1];

  return (
    <section
      id="pricing"
      className="pricing-section"
      aria-labelledby="pricing-heading"
    >
      <div className="pricing-pattern">
        <Image src="/svg/hero-pattern.svg" alt="" fill className="object-cover" aria-hidden />
      </div>

      <div className="pricing-container">
        <div className="pricing-heading">
          <h2 id="pricing-heading" className="pricing-title">
            Pricing Plans
          </h2>
          <p className="pricing-subtitle">
            Choose a plan that fits your family&apos;s schedule
          </p>
        </div>

        <div className="pricing-tabs">
          {durations.map((label, index) => (
            <button
              key={label}
              type="button"
              className={[
                "pricing-tab",
                index === 0 && "pricing-tabFirst",
                index === durations.length - 1 && "pricing-tabLast",
                activeDuration === index && "pricing-tabActive",
              ]
                .filter(Boolean)
                .join(" ")}
              aria-pressed={activeDuration === index}
              onClick={() => setActiveDuration(index)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="pricing-carouselWrapper">
          <div className="pricing-carouselTrack max-md:hidden">
            {homePricingPlans.map((plan) => (
              <PlanCard key={`${plan.id}-${activeDuration}`} plan={plan} />
            ))}
          </div>
          <div className="pricing-carouselTrack md:hidden">
            <PlanCard plan={featuredPlan} />
          </div>
        </div>

        <div className="pricing-navigation">
          <button
            type="button"
            className="pricing-navButton md:hidden"
            aria-label="Previous plan"
            onClick={() => setActiveIndex((i) => (i === 0 ? homePricingPlans.length - 1 : i - 1))}
          >
            <span className="pricing-navIconPrev">›</span>
          </button>
          <div className="pricing-dots">
            {homePricingPlans.map((_, index) => (
              <button
                key={index}
                type="button"
                className={index === activeIndex ? "pricing-dotActive" : "pricing-dot"}
                aria-label={`Go to plan ${index + 1}`}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
          <button
            type="button"
            className="pricing-navButton md:hidden"
            aria-label="Next plan"
            onClick={() => setActiveIndex((i) => (i === homePricingPlans.length - 1 ? 0 : i + 1))}
          >
            <span className="pricing-navIconNext">›</span>
          </button>
        </div>
      </div>
    </section>
  );
}