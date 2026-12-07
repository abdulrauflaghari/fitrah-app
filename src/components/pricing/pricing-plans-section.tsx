"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  pricingPagePlans,
  sessionDurations,
  type SessionDuration,
} from "@/content/pricing";

type SlidePhase = "idle" | "exit" | "enter";
type SlideDirection = "left" | "right";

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
  featured,
  activeDuration,
}: {
  plan: (typeof pricingPagePlans)[0];
  featured: boolean;
  activeDuration: SessionDuration;
}) {
  return (
    <div
      className={
        featured
          ? "pricing-card pricing-cardFeatured"
          : "pricing-card pricing-cardNormal"
      }
    >
      <span className="pricing-badge">{plan.badge}</span>
      <h3 className="pricing-cardTitle">{plan.name}</h3>
      <p className="pricing-frequency">{plan.frequency}</p>
      <ul className="pricing-features">
        {plan.features.map((feature) => (
          <li key={feature} className="pricing-featureItem">
            <CheckIcon />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="pricing-priceWrapper">
        <span className="pricing-price">{plan.prices[activeDuration]}</span>
        <span className="pricing-pricePeriod">/ month</span>
      </div>
    </div>
  );
}

export function PricingPlansSection() {
  const [activeDuration, setActiveDuration] = useState<SessionDuration>("1 Hour");
  const [activeIndex, setActiveIndex] = useState(0);
  const [slidePhase, setSlidePhase] = useState<SlidePhase>("idle");
  const [slideDirection, setSlideDirection] = useState<SlideDirection>("left");
  const slidePhaseRef = useRef(slidePhase);
  const activeIndexRef = useRef(activeIndex);
  const pausedRef = useRef(false);

  useEffect(() => {
    slidePhaseRef.current = slidePhase;
    activeIndexRef.current = activeIndex;
  }, [slidePhase, activeIndex]);

  const goToIndex = useCallback((index: number, direction: SlideDirection) => {
    if (slidePhaseRef.current !== "idle") return;
    setSlideDirection(direction);
    setSlidePhase("exit");
    window.setTimeout(() => {
      setActiveIndex(index);
      setSlidePhase("enter");
      window.setTimeout(() => setSlidePhase("idle"), 340);
    }, 280);
  }, []);

  const goNext = useCallback(() => {
    goToIndex(
      (activeIndexRef.current + 1) % pricingPagePlans.length,
      "left",
    );
  }, [goToIndex]);

  const goPrev = useCallback(() => {
    goToIndex(
      (activeIndexRef.current - 1 + pricingPagePlans.length) %
        pricingPagePlans.length,
      "right",
    );
  }, [goToIndex]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (pausedRef.current || slidePhaseRef.current !== "idle") return;
      goToIndex(
        (activeIndexRef.current + 1) % pricingPagePlans.length,
        "left",
      );
    }, 3200);
    return () => window.clearInterval(interval);
  }, [goToIndex]);

  const planCount = pricingPagePlans.length;
  const prevIndex = (activeIndex - 1 + planCount) % planCount;
  const nextIndex = (activeIndex + 1) % planCount;
  const visiblePlans = [
    { plan: pricingPagePlans[prevIndex], featured: false, key: `prev-${prevIndex}` },
    {
      plan: pricingPagePlans[activeIndex],
      featured: true,
      key: `cur-${activeIndex}`,
    },
    { plan: pricingPagePlans[nextIndex], featured: false, key: `next-${nextIndex}` },
  ];

  const trackAnimation =
    slidePhase === "exit"
      ? slideDirection === "left"
        ? "pricing-slideOutLeft"
        : "pricing-slideOutRight"
      : slidePhase === "enter"
        ? slideDirection === "left"
          ? "pricing-slideInRight"
          : "pricing-slideInLeft"
        : "";

  return (
    <section
      id="pricing"
      className="pricing-section"
      aria-labelledby="pricing-heading"
    >
      <div className="pricing-pattern">
        <Image
          src="/svg/hero-pattern.svg"
          alt=""
          fill
          className="object-cover"
          aria-hidden
        />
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
          {sessionDurations.map((label, index) => (
            <button
              key={label}
              type="button"
              className={[
                "pricing-tab",
                index === 0 && "pricing-tabFirst",
                index === sessionDurations.length - 1 && "pricing-tabLast",
                activeDuration === label && "pricing-tabActive",
              ]
                .filter(Boolean)
                .join(" ")}
              aria-pressed={activeDuration === label}
              onClick={() => setActiveDuration(label)}
            >
              {label}
            </button>
          ))}
        </div>

        <div
          className="pricing-carouselWrapper"
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
        >
          <div className={`pricing-carouselTrack ${trackAnimation}`}>
            {visiblePlans.map(({ plan, featured, key }) => (
              <PlanCard
                key={key}
                plan={plan}
                featured={featured}
                activeDuration={activeDuration}
              />
            ))}
          </div>
        </div>

        <div className="pricing-navigation">
          <button
            type="button"
            className="pricing-navButton"
            aria-label="Previous plan"
            onClick={goPrev}
          >
            <Image
              src="/svg/Vector1.svg"
              alt=""
              width={28}
              height={54}
              className="pricing-navIconPrev"
            />
          </button>
          <div className="pricing-dots">
            {pricingPagePlans.map((_, index) => (
              <button
                key={index}
                type="button"
                className={index === activeIndex ? "pricing-dotActive" : "pricing-dot"}
                aria-label={`Go to plan ${index + 1}`}
                onClick={() =>
                  goToIndex(index, index > activeIndex ? "left" : "right")
                }
              />
            ))}
          </div>
          <button
            type="button"
            className="pricing-navButton"
            aria-label="Next plan"
            onClick={goNext}
          >
            <Image
              src="/svg/Vector1.svg"
              alt=""
              width={28}
              height={54}
              className="pricing-navIconNext"
            />
          </button>
        </div>
      </div>
    </section>
  );
}