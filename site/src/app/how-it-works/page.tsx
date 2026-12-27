import type { Metadata } from "next";
import Link from "next/link";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhyRentFromRanisa } from "@/components/home/WhyRentFromRanisa";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "How It Works | RANISA BY SONAL JAIN",
  description:
    "Learn how easy it is to browse, fit, rent, wear, and return designer outfits from Ranisa By Sonal Jain.",
};

export default function HowItWorksPage() {
  return (
    <div className="bg-[#FBF8F0] min-h-screen">
      <HowItWorks />
      <WhyRentFromRanisa />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#064442] text-center mb-8">
          Pickup &amp; Return Instructions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl border border-[#E7DFCF] p-6">
            <h3 className="font-display text-xl font-semibold text-[#064442] mb-2">
              Before Your Event
            </h3>
            <p className="text-sm text-[#6D716B] leading-relaxed">
              Visit our Vadodara boutique 1 day before your celebration (or opt
              for doorstep delivery). Every lehenga, saree, and gown arrives
              steam-pressed inside a breathable garment bag.
            </p>
          </div>
          <div className="bg-white rounded-3xl border border-[#E7DFCF] p-6">
            <h3 className="font-display text-xl font-semibold text-[#064442] mb-2">
              Easy Return
            </h3>
            <p className="text-sm text-[#6D716B] leading-relaxed">
              Simply place the outfit and all included dupattas/blouses back in
              the Ranisa bag—no washing or ironing required. Return by your
              scheduled end date and your refundable deposit is processed within
              2–3 business days.
            </p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 h-12 px-8 rounded-full bg-[#064442] text-white text-sm font-medium hover:bg-[#0C5753]"
          >
            <span>Start Exploring Outfits</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
