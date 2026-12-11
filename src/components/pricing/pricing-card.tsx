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
  const price = plan.prices[activeDuration];
  const enrollHref = `${plan.enrollmentHref}?plan=${encodeURIComponent(plan.id)}&name=${encodeURIComponent(plan.name)}&duration=${encodeURIComponent(activeDuration)}&price=${encodeURIComponent(price)}`;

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
      <p className="pricing-duration">{activeDuration}</p>
      <p className="pricing-description">{plan.description}</p>
      <ul className="pricing-features">
        {plan.features.map((feature) => (
          <li key={feature} className="pricing-featureItem">
            <CheckIcon />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="pricing-priceWrapper">
        <span className="pricing-price">{price}</span>
        <span className="pricing-pricePeriod">/ month</span>
      </div>
      <p className="pricing-durationHint">Selected length: {activeDuration}</p>
      <Link
        href={enrollHref}
        className={
          featured ? "pricing-enrollBtn pricing-enrollBtnFeatured" : "pricing-enrollBtn"
        }
      >
        {plan.enrollmentLabel}
      </Link>
    </article>
  );
}
