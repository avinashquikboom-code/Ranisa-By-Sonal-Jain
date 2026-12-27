import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowRight, ShieldCheck } from "lucide-react";
import { RENTAL_PLANS } from "@/data/site";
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
        <div className="text-center mb-10 sm:mb-12">
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <span
              className="h-px w-10 sm:w-24 md:w-32 bg-gradient-to-r from-transparent to-[#B18B35]"
              aria-hidden="true"
            />
            <span
              className="h-1.5 w-1.5 rotate-45 bg-[#B18B35] shrink-0 hidden sm:block"
              aria-hidden="true"
            />
            <h1 className="font-price text-2xl sm:text-3xl md:text-[2.25rem] font-bold tracking-tight leading-tight text-[#064442]">
              Flexible Rental Plans
            </h1>
            <span
              className="h-1.5 w-1.5 rotate-45 bg-[#B18B35] shrink-0 hidden sm:block"
              aria-hidden="true"
            />
            <span
              className="h-px w-10 sm:w-24 md:w-32 bg-gradient-to-l from-transparent to-[#B18B35]"
              aria-hidden="true"
            />
          </div>
          <p className="mt-3 font-price text-sm sm:text-base max-w-xl mx-auto text-[#6D716B]">
            Thoughtfully structured durations for local celebrations, multi-day
            weddings, and destination events.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {RENTAL_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={cn(
                "rounded-3xl border p-7 flex flex-col bg-white shadow-xs transition-shadow hover:shadow-md h-full",
                plan.popular
                  ? "border-[#B18B35] ring-1 ring-[#B18B35]/30"
                  : "border-[#E7DFCF]"
              )}
            >
              <div className="min-h-[32px] mb-2">
                {plan.popular && (
                  <span className="inline-flex px-3 py-1 rounded-full bg-[#F3EAD3] text-[#064442] font-price text-[11px] font-semibold uppercase tracking-wider">
                    Most Popular
                  </span>
                )}
              </div>

              <h2 className="font-price text-xl sm:text-2xl font-bold text-[#064442]">
                {plan.title}
              </h2>
              <p className="mt-2 font-price text-sm text-[#6D716B] leading-relaxed">
                {plan.subtitle}
              </p>

              <div className="mt-5 p-4 rounded-2xl bg-[#FBF8F0] border border-[#E7DFCF]">
                <p className="font-price text-lg font-bold text-[#064442]">
                  {plan.multiplierLabel}
                </p>
                <p className="font-price text-xs text-[#B18B35] font-semibold mt-1">
                  Deposit: {plan.depositRange}
                </p>
              </div>

              <ul className="mt-6 space-y-3 flex-1 font-price">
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
                  "mt-8 h-11 rounded-full font-price text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors",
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

        {/* Policy & Care Strip */}
        <div className="mt-12 max-w-4xl mx-auto bg-white rounded-3xl border border-[#E7DFCF] p-6 sm:p-8 space-y-5">
          <div className="flex items-start gap-4">
            <ShieldCheck className="h-6 w-6 text-[#B18B35] shrink-0 mt-0.5" />
            <div className="font-price text-sm text-[#6D716B] leading-relaxed">
              <h3 className="font-price text-lg sm:text-xl font-bold text-[#064442] mb-1">
                Transparent Deposit, Care &amp; Return Policy
              </h3>
              <p>
                Every rental includes professional dry-cleaning and steam
                pressing before delivery and after return. The refundable
                security deposit is returned within 2–3 business days after our
                boutique verifies garment condition. Late returns beyond the
                agreed date may incur additional daily extension charges.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E7DFCF] flex flex-wrap gap-4 font-price text-xs font-semibold">
            <Link
              href="/policies/faqs"
              className="text-[#064442] hover:text-[#B18B35] inline-flex items-center gap-1"
            >
              Read Rental FAQs <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/policies/rental-policy"
              className="text-[#064442] hover:text-[#B18B35] inline-flex items-center gap-1"
            >
              Full Rental Policy <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/policies/terms"
              className="text-[#064442] hover:text-[#B18B35] inline-flex items-center gap-1"
            >
              Terms &amp; Conditions <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
