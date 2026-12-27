import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B18B35] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#064442] text-white hover:bg-[#0C5753] shadow-sm hover:shadow-md",
        gold: "bg-[#B18B35] text-white hover:bg-[#9c782a] shadow-sm",
        outline:
          "border border-[#064442] text-[#064442] bg-transparent hover:bg-[#064442] hover:text-white",
        outlineGold:
          "border border-[#B18B35] text-[#B18B35] bg-transparent hover:bg-[#B18B35] hover:text-white",
        subtle:
          "bg-[#F3EAD3] text-[#064442] hover:bg-[#e8dab8]",
        ghost:
          "text-[#172D2B] hover:bg-[#F5EFE0] hover:text-[#064442]",
      },
      size: {
        default: "h-11 px-6 rounded-full text-sm",
        sm: "h-9 px-4 rounded-full text-xs",
        lg: "h-12 px-8 rounded-full text-sm sm:text-base",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { buttonVariants };
