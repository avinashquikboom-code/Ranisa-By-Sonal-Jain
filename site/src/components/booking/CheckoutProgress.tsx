import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type CheckoutStepNumber = 1 | 2 | 3 | 4;

interface CheckoutProgressProps {
  currentStep: CheckoutStepNumber;
  className?: string;
}

const STEPS: Array<{ num: CheckoutStepNumber; label: string }> = [
  { num: 1, label: "Select Outfit" },
  { num: 2, label: "Your Details" },
  { num: 3, label: "Review & Payment" },
  { num: 4, label: "Booking Confirmed" },
];

export function CheckoutProgress({
  currentStep,
  className,
}: CheckoutProgressProps) {
  return (
    <nav
      aria-label="Checkout progress"
      className={cn(
        "w-full max-w-[1100px] mx-auto py-4 sm:py-6",
        className
      )}
    >
      <ol className="grid grid-cols-4 items-start w-full">
        {STEPS.map((step, idx) => {
          const isCompleted = step.num < currentStep;
          const isActive = step.num === currentStep;
          const isFilled = isCompleted || isActive;

          const leftLineDone = step.num <= currentStep;
          const rightLineDone = step.num < currentStep;

          return (
            <li
              key={step.num}
              className="flex flex-col items-center text-center min-w-0"
            >
              {/* Circle row with left/right connecting lines vertically centered */}
              <div className="relative flex items-center justify-center w-full h-[40px] sm:h-[56px] lg:h-[72px]">
                {/* Left segment (all except step 1) */}
                {idx > 0 ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex-1 h-[3px] lg:h-[4px]",
                      leftLineDone ? "bg-[#064442]" : "bg-[#D9D6CE]"
                    )}
                  />
                ) : (
                  <span aria-hidden="true" className="flex-1" />
                )}

                {/* Step Circle */}
                <span
                  aria-current={isActive ? "step" : undefined}
                  className={cn(
                    "shrink-0 rounded-full flex items-center justify-center font-sans font-bold leading-none",
                    "h-[40px] w-[40px] sm:h-[56px] sm:w-[56px] lg:h-[72px] lg:w-[72px]",
                    isFilled
                      ? "bg-[#064442] text-white"
                      : "bg-white border-[2px] border-[#C9C9C4] text-[#8E928C]"
                  )}
                >
                  {isCompleted ? (
                    <Check
                      className="h-4 w-4 sm:h-6 sm:w-6 lg:h-7 lg:w-7"
                      strokeWidth={2.75}
                      aria-hidden="true"
                    />
                  ) : (
                    <span className="text-[15px] sm:text-[21px] lg:text-[26px]">
                      {step.num}
                    </span>
                  )}
                </span>

                {/* Right segment (all except step 4) */}
                {idx < STEPS.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex-1 h-[3px] lg:h-[4px]",
                      rightLineDone ? "bg-[#064442]" : "bg-[#D9D6CE]"
                    )}
                  />
                ) : (
                  <span aria-hidden="true" className="flex-1" />
                )}
              </div>

              {/* Label centered beneath circle */}
              <span
                className={cn(
                  "mt-2.5 sm:mt-3.5 lg:mt-4 font-sans leading-snug px-1",
                  "text-[11px] sm:text-[16px] lg:text-[23px]",
                  isActive
                    ? "font-bold text-[#172D2B]"
                    : isCompleted
                      ? "font-normal text-[#172D2B]"
                      : "font-normal text-[#8E928C]"
                )}
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
