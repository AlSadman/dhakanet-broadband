"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQS } from "@/data/faq";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

interface FAQProps {
  limit?: number;
  showHeading?: boolean;
}

export function FAQ({ limit, showHeading = true }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const displayFaqs = limit ? FAQS.slice(0, limit) : FAQS;

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-22 bg-gradient-to-b from-white via-surface-ice to-brand-ice/40 border-t border-brand-border/60" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <SectionHeading
            badge="Frequently Asked Questions"
            badgeColor="cyan"
            title="Got Questions? We Have Answers."
            subtitle="Everything you need to know about our fiber speeds, installation timeline, coverage, and billing."
          />
        )}

        <div className="space-y-4">
          {displayFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={faq.id} delay={0.05 * index} direction="up">
                <div
                  className={cn(
                    "rounded-2xl border bg-white/95 backdrop-blur-md transition-all duration-200 shadow-card overflow-hidden",
                    isOpen ? "border-brand-blue/50 ring-1 ring-brand-blue/20" : "border-brand-border hover:border-brand-blue/30"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    id={`faq-question-${faq.id}`}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-brand-navy hover:text-brand-blue transition-colors focus:outline-none"
                  >
                    <span className="flex items-center gap-3">
                      <HelpCircle className={cn("w-5 h-5 shrink-0 transition-colors", isOpen ? "text-brand-blue" : "text-brand-muted")} />
                      <span>{faq.question}</span>
                    </span>
                    <ChevronDown
                      className={cn(
                        "w-5 h-5 text-brand-muted shrink-0 transition-transform duration-200",
                        isOpen && "rotate-180 text-brand-blue"
                      )}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-answer-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-question-${faq.id}`}
                      className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-brand-muted leading-relaxed border-t border-slate-100 animate-in fade-in slide-in-from-top-1 duration-200"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
