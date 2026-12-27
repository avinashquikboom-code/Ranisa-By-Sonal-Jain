"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  CreditCard,
  ArrowRight,
  ArrowDown,
} from "lucide-react";

const STEPS = [
  {
    id: "step-1",
    title: "Choose Your Outfit",
    description: "Browse & select from our exclusive collection.",
    icon: "hanger" as const,
  },
  {
    id: "step-2",
    title: "Select Rental Dates",
    description: "Pick your event & rental duration.",
    icon: "calendar" as const,
  },
  {
    id: "step-3",
    title: "Book & Pay",
    description: "Confirm your booking with a secure payment.",
    icon: "card" as const,
  },
  {
    id: "step-4",
    title: "Wear & Return",
    description: "Enjoy your special occasion and return the outfit on time.",
    icon: "dress" as const,
  },
];

function HangerIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className="h-7 w-7 text-[#064442]"
      aria-hidden="true"
    >
      <path
        d="M16 10.5C16 8.6 17.3 7.2 19 7.2C20.5 7.2 21.6 8.3 21.6 9.6C21.6 11 20.5 11.8 19.1 12.2C17.4 12.7 16 13.5 16 15V15.8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M16 15.8L4.8 23C3.7 23.7 4.2 25.4 5.5 25.4H26.5C27.8 25.4 28.3 23.7 27.2 23L16 15.8Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DressIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className="h-7 w-7 text-[#064442]"
      aria-hidden="true"
    >
      <path
        d="M12.5 5.5H19.5L18.2 10.2L20.5 13H11.5L13.8 10.2L12.5 5.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 13L6.4 25.5C6 26.3 6.6 27 7.5 27H24.5C25.4 27 26 26.3 25.6 25.5L20.5 13"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 13H20.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StepIcon({ icon }: { icon: (typeof STEPS)[number]["icon"] }) {
  if (icon === "hanger") return <HangerIcon />;
  if (icon === "dress") return <DressIcon />;
  if (icon === "calendar") {
    return (
      <CalendarDays
        className="h-7 w-7 text-[#064442]"
        strokeWidth={1.65}
        aria-hidden="true"
      />
    );
  }
  return (
    <CreditCard
      className="h-7 w-7 text-[#064442]"
      strokeWidth={1.65}
      aria-hidden="true"
    />
  );
}

function SubtleFloralCorner({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 6C58 10 96 42 110 98C66 88 28 56 6 6Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="38" cy="38" r="14" stroke="currentColor" strokeWidth="0.9" />
      <path
        d="M12 78C34 80 54 94 64 114"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M78 12C82 34 94 54 114 64"
        stroke="currentColor"
        strokeWidth="0.9"
      />
    </svg>
  );
}

export function HowItWorks() {
  return (
    <section
      aria-label="How It Works"
      className="bg-[#FBF8F0] py-8 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-10"
    >
      <div className="relative max-w-[1440px] mx-auto bg-[#FBF8F0] border border-[#B18B35]/45 rounded-2xl px-5 sm:px-8 lg:px-12 py-10 sm:py-12 overflow-hidden">
        {/* Subtle floral line-art corners */}
        <SubtleFloralCorner className="pointer-events-none absolute top-0 left-0 w-24 sm:w-32 text-[#B18B35]/28" />
        <SubtleFloralCorner className="pointer-events-none absolute top-0 right-0 w-24 sm:w-32 text-[#B18B35]/28 -scale-x-100" />

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="relative text-center mb-9 sm:mb-10"
        >
          <div className="flex items-center justify-center gap-4 sm:gap-5">
            <span
              className="h-px w-10 sm:w-20 bg-gradient-to-r from-transparent to-[#B18B35]"
              aria-hidden="true"
            />
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-semibold text-[#172D2B] leading-tight">
              How It Works
            </h2>
            <span
              className="h-px w-10 sm:w-20 bg-gradient-to-l from-transparent to-[#B18B35]"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 font-sans text-sm sm:text-base text-[#6D716B]">
            Renting your dream outfit is simple!
          </p>
        </motion.div>

        {/* Four-Step Horizontal Layout */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-start gap-7 md:gap-8 lg:gap-2">
          {STEPS.map((item, idx) => (
            <div key={item.id} className="contents">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group flex flex-col items-center text-center px-2"
              >
                {/* Minimal 64–68px light-gold/cream circle with teal outline icon */}
                <div className="h-[66px] w-[66px] rounded-full bg-[#F3EAD3] border border-[#B18B35]/35 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <StepIcon icon={item.icon} />
                </div>

                <h3 className="mt-4 font-display text-xl lg:text-[22px] font-semibold text-[#064442] leading-snug transition-colors duration-200 group-hover:text-[#0C5753]">
                  {item.title}
                </h3>

                <p className="mt-1.5 font-sans text-sm sm:text-[15px] text-[#6D716B] leading-snug max-w-[230px]">
                  {item.description}
                </p>
              </motion.div>

              {idx < STEPS.length - 1 && (
                <>
                  {/* Desktop horizontal thin gold arrow aligned with circular icons */}
                  <div
                    className="hidden lg:flex items-center justify-center h-[66px] text-[#B18B35] px-1"
                    aria-hidden="true"
                  >
                    <motion.span
                      animate={{ x: [0, 3, 0] }}
                      transition={{
                        duration: 2.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: idx * 0.25,
                      }}
                      className="inline-flex"
                    >
                      <ArrowRight className="h-5 w-5" strokeWidth={1.6} />
                    </motion.span>
                  </div>

                  {/* Mobile subtle vertical arrow */}
                  <div
                    className="flex md:hidden items-center justify-center text-[#B18B35]/80 -my-3"
                    aria-hidden="true"
                  >
                    <ArrowDown className="h-4 w-4" strokeWidth={1.6} />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
