import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FormCardProps {
  title?: string;
  description?: string;
  icon?: string;
  children: ReactNode;
  className?: string;
}

export function FormCard({
  title,
  description,
  icon,
  children,
  className,
}: FormCardProps) {
  return (
    <div
      className={cn(
        "bg-white rounded-2xl border border-[#E8E3D5] shadow-[0_2px_12px_rgba(6,68,66,0.03)] overflow-hidden",
        className
      )}
    >
      {(title || description) && (
        <div className="px-5 sm:px-6 py-4 border-b border-[#E8E3D5] flex items-start gap-2.5">
          {icon && <i className={`${icon} text-lg text-[#B18B35] mt-0.5`} />}
          <div>
            {title && (
              <h2 className="font-display text-lg font-semibold text-[#064442]">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-xs text-[#77766F] mt-0.5">{description}</p>
            )}
          </div>
        </div>
      )}
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}
