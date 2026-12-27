import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Rental Policy | RANISA BY SONAL JAIN",
};

export default function RentalPolicyPage() {
  return (
    <div className="bg-[#FBF8F0] min-h-screen py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <SectionHeading title="Rental Policy" />
        <div className="bg-white rounded-3xl border border-[#E7DFCF] p-7 sm:p-10 space-y-6 text-sm text-[#6D716B] leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-semibold text-[#064442] mb-2">
              1. Rental Duration &amp; Dates
            </h2>
            <p>
              Standard rental periods are 3, 5, or 7 days. Pickup is arranged 1
              day before your event date, and the outfit must be returned on the
              agreed final return day.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-[#064442] mb-2">
              2. Security Deposit
            </h2>
            <p>
              A refundable security deposit applies to every outfit and is
              refunded within 2–3 business days after boutique inspection upon
              return.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-[#064442] mb-2">
              3. Cleaning &amp; Garment Care
            </h2>
            <p>
              Complimentary dry-cleaning and steam pressing are included. Please
              do not wash, iron, or alter the outfit yourself.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-[#064442] mb-2">
              4. Late Returns &amp; Damage
            </h2>
            <p>
              Late returns may attract a daily extension charge if not informed
              in advance. Normal wear is covered; significant damage or missing
              components are assessed transparently against the deposit.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
