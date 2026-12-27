import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Terms & Conditions | RANISA BY SONAL JAIN",
};

export default function TermsPage() {
  return (
    <div className="bg-[#FBF8F0] min-h-screen py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <SectionHeading title="Terms & Conditions" />
        <div className="bg-white rounded-3xl border border-[#E7DFCF] p-7 sm:p-10 space-y-6 text-sm text-[#6D716B] leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-semibold text-[#064442] mb-2">
              Reservation Confirmation
            </h2>
            <p>
              Bookings are confirmed only after final date verification and
              payment confirmation with our Vadodara boutique team.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-[#064442] mb-2">
              Identity Verification
            </h2>
            <p>
              A valid government photo ID may be requested during boutique
              pickup or doorstep delivery for security verification.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-[#064442] mb-2">
              Cancellations &amp; Rescheduling
            </h2>
            <p>
              Rescheduling requests are accommodated based on outfit
              availability. Please contact our boutique as early as possible
              if your event date changes.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
