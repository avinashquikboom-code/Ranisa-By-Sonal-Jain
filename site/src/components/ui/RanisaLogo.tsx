import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface RanisaLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
  asLink?: boolean;
}

export function RanisaLogo({
  variant = "dark",
  size = "md",
  className,
  asLink = true,
}: RanisaLogoProps) {
  const isLight = variant === "light";

  const heightClass =
    size === "sm"
      ? "h-10 sm:h-11"
      : size === "lg"
        ? "h-16 sm:h-20"
        : "h-12 sm:h-14";

  const content = (
    <span
      className={cn(
        "inline-flex items-center select-none group",
        isLight &&
          "bg-[#FBF8F0] px-4 py-2.5 rounded-2xl border border-[#B18B35]/35 shadow-sm",
        className
      )}
    >
      <Image
        src="/images/branding/ranisa-logo.png"
        alt="RANISA BY SONAL JAIN"
        width={2000}
        height={666}
        priority={!isLight}
        className={cn(
          heightClass,
          "w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
        )}
      />
    </span>
  );

  if (!asLink) return content;
  return (
    <Link
      href="/"
      aria-label="Ranisa By Sonal Jain Home"
      className="inline-flex items-center shrink-0"
    >
      {content}
    </Link>
  );
}
