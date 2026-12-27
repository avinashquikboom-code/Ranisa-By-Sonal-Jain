"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export default function FAQsPage() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <div className="bg-[#FBF8F0] min-h-screen py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about renting, fittings, deposits, and returns."
        />

        <div className="space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-[#E7DFCF] overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-widest text-[#B18B35] mb-1">
                      {faq.category}
                    </span>
                    <span className="font-display text-base sm:text-lg font-semibold text-[#064442]">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 text-[#B18B35] shrink-0 transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-[#6D716B] leading-relaxed border-t border-[#E7DFCF]/60">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
