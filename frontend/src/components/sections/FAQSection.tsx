"use client";

import { ReactNode, useState } from "react";
import { Animation } from "../../components/ui/Animation";

type FAQItem = {
  question: string;
  answer: ReactNode;
};

type FAQSectionProps = {
  title: ReactNode;
  description?: string;
  faqs: FAQItem[];
  variant?: "default" | "insight";
  eyebrow?: string;
};

export default function FAQSection({
  title,
  description,
  faqs,
  variant = "default",
  eyebrow,
}: FAQSectionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const isInsight = variant === "insight";

  const toggleFaq = (index: number) => {
    setOpenFaq((current) => (current === index ? null : index));
  };

  return (
    <section className="bg-[#050B18]">
      <div
        className={`mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 ${
          isInsight ? "py-12 sm:py-16 lg:py-20" : "py-16 lg:py-20"
        }`}
      >
        {/* FAQ HEADER */}
        <Animation>
          <div
            className={
              isInsight
                ? "mb-9 max-w-[700px] text-left sm:mb-10"
                : "text-center"
            }
          >
            {isInsight && eyebrow && (
              <p className="mb-4 text-sm sm:text-base font-semibold uppercase tracking-wide text-[#0F66EA]">
                {eyebrow}
              </p>
            )}

            <h2
              className={
                isInsight
                  ? "max-w-[650px] text-[24px] font-normal leading-[1.45] text-white sm:text-[28px] lg:text-[30px]"
                  : "mx-auto max-w-[700px] text-3xl font-normal text-white sm:text-4xl sm:leading-[1.4]"
              }
            >
              {title}
            </h2>

            {description && (
              <p
                className={`sectionDescription mt-3 text-[#D1D1D1] ${
                  isInsight
                    ? "max-w-[670px] text-left"
                    : "mx-auto max-w-[670px]"
                }`}
              >
                {description}
              </p>
            )}
          </div>
        </Animation>

        {/* FAQ LIST */}
        <Animation>
          <div
            className={`mx-auto ${
              isInsight
                ? "mt-8 w-full space-y-3 sm:mt-10 lg:mt-12"
                : "mt-12 max-w-[1020px] space-y-4"
            }`}
          >
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-md border border-[#162337] bg-[#070E1B]"
                >
                  {/* QUESTION */}
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    className="flex  w-full cursor-pointer items-stretch justify-between text-left"
                  >
                    <span className="flex flex-1 items-center px-4 py-3 text-[13px] leading-relaxed text-white sm:px-4 sm:text-sm">
                      {faq.question}
                    </span>

                    <span className="flex sm:h-[50px] w-[46px] shrink-0 items-center justify-center bg-[#171E2A] text-xl font-light text-white sm:w-[54px]">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {/* ANSWER */}
                  {isOpen && (
                    <div
                      id={`faq-answer-${index}`}
                      className="border-t border-[#162337] px-4 py-4"
                    >
                      <div className="text-sm leading-6 text-white/65">
                        {faq.answer}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Animation>
      </div>
    </section>
  );
}
