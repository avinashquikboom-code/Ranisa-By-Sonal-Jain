import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("text-center mb-10 sm:mb-12", className)}>
      <div className="flex items-center justify-center gap-4 sm:gap-6">
        <span
          className={cn(
            "h-px w-10 sm:w-24 md:w-32",
            light
              ? "bg-gradient-to-r from-transparent to-[#D4B86A]"
              : "bg-gradient-to-r from-transparent to-[#B18B35]"
          )}
          aria-hidden="true"
        />
        <span
          className="h-1.5 w-1.5 rotate-45 bg-[#B18B35] shrink-0 hidden sm:block"
          aria-hidden="true"
        />
        <h2
          className={cn(
            "font-display text-2xl sm:text-3xl md:text-[2.25rem] font-semibold tracking-tight leading-tight",
            light ? "text-white" : "text-[#064442]"
          )}
        >
          {title}
        </h2>
        <span
          className="h-1.5 w-1.5 rotate-45 bg-[#B18B35] shrink-0 hidden sm:block"
          aria-hidden="true"
        />
        <span
          className={cn(
            "h-px w-10 sm:w-24 md:w-32",
            light
              ? "bg-gradient-to-l from-transparent to-[#D4B86A]"
              : "bg-gradient-to-l from-transparent to-[#B18B35]"
          )}
          aria-hidden="true"
        />
      </div>
      {subtitle && (
        <p
          className={cn(
            "mt-3 text-sm sm:text-base max-w-xl mx-auto",
            light ? "text-white/80" : "text-[#6D716B]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
