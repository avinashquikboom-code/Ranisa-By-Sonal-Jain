"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string;
  icon: string;
  bgClass: string;
  iconBgClass: string;
  iconTextClass: string;
  growth?: string;
  index?: number;
}

export function StatsCard({
  title,
  value,
  icon,
  bgClass,
  iconBgClass,
  iconTextClass,
  growth,
  index = 0,
}: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className={cn(
        "rounded-2xl border border-[#E7DFCF] p-4 sm:p-5 flex flex-col justify-between shadow-[0_2px_10px_rgba(6,68,66,0.03)] hover:shadow-[0_6px_20px_rgba(6,68,66,0.07)] transition-shadow",
        bgClass
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-medium text-[#6D716B] leading-snug">
          {title}
        </p>
        <span
          className={cn(
            "h-9 w-9 rounded-full flex items-center justify-center shrink-0",
            iconBgClass,
            iconTextClass
          )}
        >
          <i className={cn(icon, "text-lg")} />
        </span>
      </div>

      <div className="mt-3">
        <p className="text-2xl xl:text-[1.7rem] font-bold text-[#172D2B] tracking-tight">
          {value}
        </p>
        {growth ? (
          <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#159447]">
            <i className="ri-arrow-up-line" />
            <span>{growth}</span>
          </p>
        ) : (
          <p className="mt-1 text-[11px] text-[#6D716B]">Live count</p>
        )}
      </div>
    </motion.div>
  );
}
