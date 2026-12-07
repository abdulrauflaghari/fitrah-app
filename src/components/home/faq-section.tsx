"use client";

import { useState } from "react";
import { commonFaq } from "@/content/faq";

export function HomeFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full bg-cream py-24" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-[800px] px-6 md:px-12">
        <h2
          id="faq-heading"
          className="text-center text-[48px] leading-[120%] font-bold text-neutral-500"
        >
          Frequently Asked Questions
        </h2>
        <div className="mt-12 flex flex-col gap-4">
          {commonFaq.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.question} className="faq-item">
                <button
                  type="button"
                  className="faq-header"
                  aria-expanded={open}
                  aria-controls={`faq-answer-${index}`}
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
                  id={`faq-answer-${index}`}
                  className={open ? "faq-answer faq-open" : "faq-answer"}
                  role="region"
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