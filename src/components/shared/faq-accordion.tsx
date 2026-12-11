"use client";

import { useState } from "react";
import type { FaqItem } from "@/types";

type FaqAccordionProps = {
  items: FaqItem[];
  headingId?: string;
  heading?: string;
  className?: string;
};

/** Shared FAQ accordion used across marketing pages. */
export function FaqAccordion({
  items,
  headingId = "faq-heading",
  heading = "Frequently Asked Questions",
  className = "w-full bg-cream py-24",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className={className} aria-labelledby={headingId}>
      <div className="mx-auto max-w-[800px] px-6 md:px-12">
        <h2
          id={headingId}
          className="text-center text-[32px] leading-[120%] font-bold text-neutral-500 sm:text-[40px] lg:text-[48px]"
        >
          {heading}
        </h2>
        <div className="mt-12 flex flex-col gap-4">
          {items.map((item, index) => {
            const open = openIndex === index;
            const panelId = `${headingId}-answer-${index}`;
            const buttonId = `${headingId}-button-${index}`;
            return (
              <div key={item.question} className="faq-item">
                <button
                  type="button"
                  id={buttonId}
                  className="faq-header focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(open ? null : index)}
                >
                  <span>{item.question}</span>
                  <svg
                    className={open ? "faq-chevron faq-rotate" : "faq-chevron"}
                    viewBox="0 0 24 24"
                    aria-hidden
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={open ? "faq-answer faq-open" : "faq-answer"}
                >
                  <div className="faq-answerInner">{item.answer}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}