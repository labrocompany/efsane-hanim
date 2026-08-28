"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

type FAQItem = { question: string; answer: string };

type FAQAccordionProps = {
  title: string;
  items: FAQItem[];
};

export function FAQAccordion({ title, items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-cream py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy text-center mb-12">
          {title}
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {items.map((item, i) => (
            <div key={i} className="bg-navy border border-white/10">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between p-5 text-left"
              >
                <span className="text-white text-sm font-medium pr-4">{item.question}</span>
                {openIndex === i ? (
                  <Minus className="h-4 w-4 text-gold shrink-0" />
                ) : (
                  <Plus className="h-4 w-4 text-gold shrink-0" />
                )}
              </button>
              {openIndex === i && (
                <div className="px-5 pb-5">
                  <p className="text-white/60 text-sm leading-relaxed">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
