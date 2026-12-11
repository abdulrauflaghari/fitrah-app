import Link from "next/link";
import type { PricingPagePlan, SessionDuration } from "@/content/pricing";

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

type PricingCardProps = {
  plan: PricingPagePlan;
  featured: boolean;
  activeDuration: SessionDuration;
};

export function PricingCard({ plan, featured, activeDuration }: PricingCardProps) {
  const durationLabel = plan.classDurationConfirmed
    ? activeDuration
    : plan.classDurationPendingLabel;

  return (
    <article
      className={
        featured
          ? "pricing-card pricing-cardFeatured"
          : "pricing-card pricing-cardNormal"
      }
    >
      <span className="pricing-badge">{plan.badge}</span>
      <h3 className="pricing-cardTitle">{plan.name}</h3>
      <p className="pricing-frequency">{plan.frequency}</p>
      <p className="pricing-duration">{durationLabel}</p>
      <p className="pricing-description">{plan.description}</p>
      <ul className="pricing-features">
        {plan.features.map((feature) => (
          <li key={feature} className="pricing-featureItem">
            <CheckIcon />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="pricing-priceWrapper pricing-priceWrapperPending">
        <span className="pricing-price pricing-pricePending">{plan.monthlyFee}</span>
        <span className="pricing-pricePeriod">/ month</span>
      </div>
      {plan.classDurationConfirmed ? (
        <p className="pricing-durationHint">Selected length: {activeDuration}</p>
      ) : null}
      <Link
        href={plan.enrollmentHref}
        className={
          featured ? "pricing-enrollBtn pricing-enrollBtnFeatured" : "pricing-enrollBtn"
        }
      >
        {plan.enrollmentLabel}
      </Link>
    </article>
  );
}