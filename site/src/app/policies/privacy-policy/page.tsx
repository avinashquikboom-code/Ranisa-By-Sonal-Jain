import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Privacy Policy | RANISA BY SONAL JAIN",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#FBF8F0] min-h-screen py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <SectionHeading title="Privacy Policy" />
        <div className="bg-white rounded-3xl border border-[#E7DFCF] p-7 sm:p-10 space-y-6 text-sm text-[#6D716B] leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-semibold text-[#064442] mb-2">
              Information We Respect
            </h2>
            <p>
              Customer details provided during booking or contact inquiries are
              used solely to coordinate outfit fittings, pickups, deliveries, and
              rental support.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-[#064442] mb-2">
              Virtual Try-On Photos
            </h2>
            <p>
              In the current preview mode, photos selected on the Virtual Try-On
              page remain locally inside your browser and are never transmitted
              to external servers.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-[#064442] mb-2">
              Data Storage in Preview Build
            </h2>
            <p>
              Wishlist items, rental bag selections, and demo bookings are
              stored locally in your browser&apos;s storage for seamless testing.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
