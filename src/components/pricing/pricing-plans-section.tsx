"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { PricingCard } from "@/components/pricing/pricing-card";
import {
  pricingPagePlans,
  pricingSectionCopy,
  sessionDurations,
  type SessionDuration,
} from "@/content/pricing";

type SlidePhase = "idle" | "exit" | "enter";
type SlideDirection = "left" | "right";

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
            {pricingSectionCopy.title}
          </h2>
          <p className="pricing-subtitle">{pricingSectionCopy.subtitle}</p>
        </div>

        <p className="pricing-disclaimer">{pricingSectionCopy.feeDisclaimer}</p>

        <div className="pricing-tabs" role="tablist" aria-label="Session length">
          {sessionDurations.map((label, index) => (
            <button
              key={label}
              type="button"
              role="tab"
              className={[
                "pricing-tab",
                index === 0 && "pricing-tabFirst",
                index === sessionDurations.length - 1 && "pricing-tabLast",
                activeDuration === label && "pricing-tabActive",
              ]
                .filter(Boolean)
                .join(" ")}
              aria-selected={activeDuration === label}
              onClick={() => setActiveDuration(label)}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="pricing-tabsNote">{pricingSectionCopy.durationTabsNote}</p>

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
              <PricingCard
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
            {pricingPagePlans.map((plan, index) => (
              <button
                key={plan.id}
                type="button"
                className={index === activeIndex ? "pricing-dotActive" : "pricing-dot"}
                aria-label={`Go to ${plan.name}`}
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