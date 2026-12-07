import {
  includedFeatures,
  pricingHero,
  pricingPlans,
  sessionDurations,
} from "@/content/pricing";
import { commonFaq } from "@/content/faq";
import { CtaBanner } from "@/components/shared/cta-banner";
import { FaqList } from "@/components/shared/faq-list";
import { SectionHeading } from "@/components/shared/section-heading";
import { SectionShell } from "@/components/shared/section-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function PricingPageSections() {
  return (
    <>
      <SectionShell className="bg-emerald-50">
        <SectionHeading title={pricingHero.title} description={pricingHero.description} />
      </SectionShell>

      <SectionShell>
        <SectionHeading
          title="Pricing Plans"
          description="Choose a plan that fits your family's schedule"
        />
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {sessionDurations.map((duration, index) => (
            <button
              key={duration}
              type="button"
              className={
                index === 2
                  ? "rounded-full bg-emerald-700 px-4 py-2 text-sm font-medium text-white"
                  : "rounded-full border border-emerald-200 px-4 py-2 text-sm font-medium text-emerald-800"
              }
            >
              {duration}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <Card
              key={plan.id}
              className={plan.popular ? "ring-2 ring-emerald-600" : undefined}
            >
              {plan.popular ? (
                <p className="text-xs font-semibold uppercase text-emerald-600">Popular</p>
              ) : null}
              <h3 className="mt-2 text-xl font-semibold text-emerald-950">{plan.name}</h3>
              <p className="text-sm text-emerald-700">{plan.subtitle}</p>
              <p className="mt-4 text-2xl font-bold text-emerald-900">{plan.priceLabel}</p>
              <ul className="mt-4 space-y-2 text-sm text-emerald-900/70">
                {plan.features.map((feature) => (
                  <li key={feature}>• {feature}</li>
                ))}
              </ul>
              <div className="mt-6">
                <Button href="/contact" className="w-full">
                  Get started
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </SectionShell>

      <SectionShell className="bg-emerald-50/50">
        <SectionHeading title="What's Included in Every Plan" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {includedFeatures.map((feature) => (
            <Card key={feature.title}>
              <h3 className="font-semibold text-emerald-950">{feature.title}</h3>
              <p className="mt-2 text-sm text-emerald-900/70">{feature.description}</p>
            </Card>
          ))}
        </div>
      </SectionShell>

      <SectionShell>
        <SectionHeading title="Frequently Asked Questions" />
        <FaqList items={commonFaq} />
      </SectionShell>

      <CtaBanner />
    </>
  );
}