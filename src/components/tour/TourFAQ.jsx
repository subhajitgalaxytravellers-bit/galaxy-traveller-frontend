"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

// Questions saved as "What is ... package." read better ending in "?"
const asQuestion = (q = "") => {
  const s = String(q).trim();
  return /^(what|how|is|are|can|do|does|will|when|where|which|who|why|should)\b/i.test(s)
    ? s.replace(/[.\s]*$/, "?")
    : s;
};

export default function TourFAQ({ faqs }) {
  const [expandedItems, setExpandedItems] = useState(new Set());

  const toggleItem = (index) => {
    setExpandedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
        <h2 className="font-heading text-2xl font-semibold tracking-tight">Frequently Asked Questions</h2>
        <a
          href="#booking"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
          Still have questions? <span className="font-semibold text-primary">Ask us →</span>
        </a>
      </div>

      <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
        {faqs.map((faq, index) => {
          const open = expandedItems.has(index);
          return (
            <div key={index} className={open ? "bg-primary/[0.03]" : ""}>
              <button
                type="button"
                className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/30"
                onClick={() => toggleItem(index)}
                aria-expanded={open}
                data-testid={`faq-question-${index}`}>
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-semibold transition-colors ${
                    open ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
                  }`}>
                  Q
                </span>
                <span className="flex-1 text-[15px] font-medium text-foreground">
                  {asQuestion(faq.question)}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
                    open ? "rotate-180 text-primary" : ""
                  }`}
                />
              </button>

              {open && (
                <div
                  className="animate-in fade-in-0 slide-in-from-top-1 pb-5 pl-[64px] pr-5 duration-300"
                  data-testid={`faq-answer-${index}`}>
                  <p className="text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
