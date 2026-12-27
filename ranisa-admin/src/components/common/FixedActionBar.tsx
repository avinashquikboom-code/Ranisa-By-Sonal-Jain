import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FixedActionBarProps {
  children: ReactNode;
  className?: string;
}

/**
 * Fixed bottom action bar aligned cleanly to the main content area,
 * respecting the fixed 264px desktop sidebar (left-0 on mobile/tablet, lg:left-[264px] on desktop).
 */
export function FixedActionBar({ children, className }: FixedActionBarProps) {
  return (
    <div
      className={cn(
        "fixed bottom-0 right-0 left-0 lg:left-[264px] z-30",
        "bg-white/95 backdrop-blur-md border-t border-[#E8E3D5]",
        "shadow-[0_-6px_24px_rgba(6,68,66,0.06)]",
        "px-4 sm:px-5 md:px-6 lg:px-8 pt-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom))]",
        className
      )}
    >
      <div className="w-full flex flex-wrap items-center justify-between gap-3">
        {children}
      </div>
    </div>
  );
}
