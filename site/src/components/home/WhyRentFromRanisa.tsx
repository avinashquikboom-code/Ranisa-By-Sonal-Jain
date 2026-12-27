"use client";

import { motion } from "framer-motion";
import { Crown, Gem, Wallet, Sparkles, ShieldCheck } from "lucide-react";
import { WHY_RENT_BENEFITS } from "@/data/site";

const iconMap = {
  crown: Crown,
  gem: Gem,
  wallet: Wallet,
  sparkles: Sparkles,
  shield: ShieldCheck,
};

export function WhyRentFromRanisa() {
  return (
    <section
      aria-label="Why Rent From Ranisa"
      className="bg-[#064442] text-white border-y border-[#B18B35]/35"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16 py-10 sm:py-12">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-6">
          {/* Left Title */}
          <div className="lg:w-[230px] xl:w-[260px] shrink-0 text-center lg:text-left lg:pr-6 lg:border-r lg:border-[#B18B35]/35">
            <h2 className="font-display text-2xl sm:text-[1.75rem] font-semibold leading-snug">
              Why Rent From{" "}
              <span className="italic text-[#D4B86A] font-medium block lg:inline">
                Ranisa?
              </span>
            </h2>
          </div>

          {/* 5 Benefits with vertical dividers */}
          <div className="flex-1 w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-0">
            {WHY_RENT_BENEFITS.map((benefit, idx) => {
              const Icon = iconMap[benefit.icon];
              return (
                <motion.div
                  key={benefit.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`flex flex-col items-center text-center px-3 lg:px-4 ${
                    idx !== 0 ? "lg:border-l lg:border-white/15" : ""
                  } ${idx === 4 ? "col-span-2 sm:col-span-1" : ""}`}
                >
                  <div className="h-11 w-11 rounded-full border border-[#D4B86A]/45 flex items-center justify-center mb-3 bg-[#0C5753]/50">
                    <Icon
                      className="h-5 w-5 text-[#D4B86A]"
                      strokeWidth={1.6}
                    />
                  </div>
                  <p className="text-xs sm:text-[13px] font-medium text-white/95 leading-snug max-w-[140px]">
                    {benefit.title}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
