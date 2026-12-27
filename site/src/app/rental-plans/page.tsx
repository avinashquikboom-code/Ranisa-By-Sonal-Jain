import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowRight, ShieldCheck } from "lucide-react";
import { RENTAL_PLANS } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Rental Plans | RANISA BY SONAL JAIN",
  description:
    "Flexible 3-day, 5-day, and 7-day designer outfit rental plans with complimentary dry cleaning.",
};

export default function RentalPlansPage() {
  return (
    <div className="bg-[#FBF8F0] min-h-screen py-12 sm:py-16">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        <SectionHeading
          title="Flexible Rental Plans"
          subtitle="Thoughtfully structured durations for local celebrations, multi-day weddings, and destination events."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {RENTAL_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={cn(
                "rounded-3xl border p-7 flex flex-col bg-white shadow-xs transition-shadow hover:shadow-md",
                plan.popular
                  ? "border-[#B18B35] ring-1 ring-[#B18B35]/30"
                  : "border-[#E7DFCF]"
              )}
            >
              {plan.popular && (
                <span className="self-start px-3 py-1 rounded-full bg-[#F3EAD3] text-[#064442] text-[11px] font-semibold uppercase tracking-wider mb-3">
                  Most Popular
                </span>
              )}
              <h2 className="font-display text-2xl font-semibold text-[#064442]">
                {plan.title}
              </h2>
              <p className="mt-2 text-sm text-[#6D716B]">{plan.subtitle}</p>

              <div className="mt-5 p-4 rounded-2xl bg-[#FBF8F0] border border-[#E7DFCF]">
                <p className="text-lg font-bold text-[#064442]">
                  {plan.multiplierLabel}
                </p>
                <p className="text-xs text-[#B18B35] font-medium mt-0.5">
                  Deposit: {plan.depositRange}
                </p>
              </div>

              <ul className="mt-6 space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-sm text-[#172D2B]"
                  >
                    <Check className="h-4 w-4 text-[#B18B35] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/collections"
                className={cn(
                  "mt-8 h-11 rounded-full text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors",
                  plan.popular
                    ? "bg-[#064442] text-white hover:bg-[#0C5753]"
                    : "border border-[#064442] text-[#064442] hover:bg-[#064442] hover:text-white"
                )}
              >
                <span>Browse Outfits</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-12 max-w-3xl mx-auto bg-white rounded-3xl border border-[#E7DFCF] p-6 sm:p-8 flex items-start gap-4">
          <ShieldCheck className="h-6 w-6 text-[#B18B35] shrink-0 mt-1" />
          <div className="text-sm text-[#6D716B] leading-relaxed">
            <h3 className="font-display text-lg font-semibold text-[#064442] mb-1">
              Transparent Deposit &amp; Care Policy
            </h3>
            <p>
              Every rental includes professional dry cleaning and steam pressing
              before delivery and after return. The refundable security deposit
              is returned within 2–3 business days after our boutique verifies
              the garment condition.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
