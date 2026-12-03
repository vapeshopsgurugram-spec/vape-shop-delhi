"use client";

import React, { useState } from "react";
import { CheckCircle2, ChevronDown, HelpCircle } from "lucide-react";

export interface FaqItem {
  q: string;
  a: string;
}

export default function HomeFaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="max-w-4xl mx-auto space-y-6 pt-2">
      <div className="text-center space-y-2.5">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-50 border border-orange-200/80 text-orange-700 text-xs font-bold shadow-2xs">
          <HelpCircle className="h-3.5 w-3.5 text-orange-600" />
          <span>Got Questions?</span>
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
          Frequently Asked Questions (FAQ)
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto">
          Details regarding ordering, authentic products, Cash on Delivery (COD), and same-day delivery in Delhi NCR.
        </p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={faq.q}
              className={`rounded-2xl bg-white border transition-all duration-200 ${
                isOpen
                  ? "border-orange-300 shadow-sm"
                  : "border-slate-200/90 hover:border-orange-200"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-3 p-4 sm:p-5 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <CheckCircle2
                    className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-colors ${
                      isOpen ? "text-orange-600" : "text-slate-400"
                    }`}
                  />
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                    {faq.q}
                  </h3>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-orange-600" : ""
                  }`}
                />
              </button>

              <div
                className={`px-4 sm:px-5 pb-4 sm:pb-5 pt-0 pl-11 sm:pl-13 ${
                  isOpen ? "block" : "hidden"
                }`}
              >
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
