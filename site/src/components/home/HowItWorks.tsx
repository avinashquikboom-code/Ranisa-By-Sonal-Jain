"use client";

import { motion } from "framer-motion";
import {
  Shirt,
  CalendarDays,
  CreditCard,
  Sparkles,
  ArrowRight,
  ArrowDown,
} from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconMap = {
  hanger: Shirt,
  calendar: CalendarDays,
  card: CreditCard,
  dress: Sparkles,
};

export function HowItWorks() {
  return (
    <section
      aria-label="How It Works"
      className="relative py-14 sm:py-16 lg:py-20 ivory-floral-bg overflow-hidden"
    >
      {/* Subtle decorative corner motifs */}
      <svg
        viewBox="0 0 180 180"
        className="pointer-events-none absolute -top-6 -left-6 w-36 sm:w-44 h-36 sm:h-44 text-[#B18B35]/15"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M10 10C70 15 110 55 115 115C65 110 15 70 10 10Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M25 25C75 30 125 80 130 135"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <circle cx="58" cy="58" r="14" stroke="currentColor" strokeWidth="1" />
      </svg>
      <svg
        viewBox="0 0 180 180"
        className="pointer-events-none absolute -bottom-6 -right-6 w-36 sm:w-44 h-36 sm:h-44 text-[#B18B35]/15 rotate-180"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M10 10C70 15 110 55 115 115C65 110 15 70 10 10Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="58" cy="58" r="14" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <SectionHeading
          title="How It Works"
          subtitle="Renting your dream outfit is simple!"
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-5 lg:gap-3">
          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <div key={item.step} className="contents">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="flex flex-col items-center text-center px-3 py-4"
                >
                  <div className="relative">
                    <div className="h-20 w-20 sm:h-22 sm:w-22 rounded-full bg-[#F3EAD3] border border-[#B18B35]/35 flex items-center justify-center shadow-sm">
                      <Icon
                        className="h-8 w-8 text-[#064442]"
                        strokeWidth={1.6}
                      />
                    </div>
                    <span className="absolute -top-1 -right-1 h-7 w-7 rounded-full bg-[#064442] text-[#D4B86A] font-display text-xs font-semibold flex items-center justify-center border-2 border-[#FBF8F0]">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-[#064442]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#6D716B] max-w-[210px] leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>

                {idx < HOW_IT_WORKS_STEPS.length - 1 && (
                  <div className="flex justify-center items-center text-[#B18B35]">
                    <ArrowRight
                      className="hidden lg:block h-6 w-6 shrink-0"
                      strokeWidth={1.75}
                    />
                    <ArrowDown
                      className="lg:hidden h-5 w-5 shrink-0"
                      strokeWidth={1.75}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
