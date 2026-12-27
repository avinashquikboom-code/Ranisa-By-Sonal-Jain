import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { VisitStore } from "@/components/home/VisitStore";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "About Us | RANISA BY SONAL JAIN",
  description:
    "Discover the story, craftsmanship, and boutique vision behind RANISA BY SONAL JAIN in Vadodara.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#FBF8F0] min-h-screen">
      <section className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16 py-14 sm:py-20">
        <SectionHeading
          title="About Ranisa By Sonal Jain"
          subtitle="Bringing royal Indian couture within effortless reach for every celebration."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative aspect-[4/3] rounded-3xl overflow-hidden border border-[#E7DFCF] shadow-sm">
            <Image
              src="/images/boutique/interior.jpg"
              alt="Ranisa By Sonal Jain boutique interior"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-5 text-sm sm:text-base text-[#6D716B] leading-relaxed">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#064442]">
              Crafted for Grace.{" "}
              <span className="italic text-[#B18B35] font-medium">
                Curated to Rent.
              </span>
            </h2>
            <p>
              Founded in Vadodara, Gujarat,{" "}
              <strong className="text-[#064442]">RANISA BY SONAL JAIN</strong>{" "}
              celebrates India&apos;s timeless textile artistry—from heirloom
              zardosi bridal lehengas and Banarasi silk sarees to contemporary
              reception gowns and vibrant Gujarati chaniya cholis.
            </p>
            <p>
              We believe every woman deserves to feel truly royal on her special
              days without investing tens of thousands in an outfit worn once.
              Each piece in our boutique is carefully maintained, professionally
              cleaned, and personally fitted so you step into every celebration
              with confidence and poise.
            </p>
            <div className="pt-2">
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 h-11 px-7 rounded-full bg-[#064442] text-white text-sm font-medium hover:bg-[#0C5753]"
              >
                <span>Explore Our Collection</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <VisitStore />
    </div>
  );
}
