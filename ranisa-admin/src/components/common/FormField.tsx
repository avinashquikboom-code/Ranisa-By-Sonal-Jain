import type { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}

export function FormField({
  label,
  required,
  error,
  hint,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={className}>
      <label className="block text-xs font-semibold text-[#172D2B] mb-1.5">
        {label}
        {required && <span className="text-[#D94B4B] ml-0.5">*</span>}
      </label>
      {children}
      {hint && !error && (
        <p className="mt-1 text-[11px] text-[#77766F]">{hint}</p>
      )}
      {error && <p className="mt-1 text-[11px] text-[#D94B4B]">{error}</p>}
    </div>
  );
}

export const adminInputClass =
  "w-full h-10 sm:h-11 px-3.5 rounded-xl bg-[#FBF8F0] border border-[#E8E3D5] text-sm text-[#172D2B] placeholder:text-[#77766F]/70 focus:outline-none focus:border-[#B18B35] focus:bg-white transition-colors";
