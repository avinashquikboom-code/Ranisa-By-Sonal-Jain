"use client";

import Image from "next/image";
import { MapPin, ArrowRight, Clock } from "lucide-react";
import { BRAND } from "@/data/site";

export function VisitStore() {
  return (
    <section
      aria-label="Visit Our Store"
      className="bg-[#FBF8F0] py-14 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-[#E7DFCF] bg-white shadow-[0_12px_32px_rgba(6,68,66,0.06)]">
          {/* Left: Storefront image */}
          <div className="relative lg:col-span-4 aspect-[4/3] lg:aspect-auto lg:min-h-[340px] overflow-hidden bg-[#F5EFE0]">
            <Image
              src="/images/boutique/storefront.jpg"
              alt="RANISA BY SONAL JAIN luxury boutique storefront"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </div>

          {/* Center: Content */}
          <div className="lg:col-span-4 px-6 sm:px-10 py-10 sm:py-12 flex flex-col items-center justify-center text-center bg-[#FBF8F0] border-y lg:border-y-0 lg:border-x border-[#E7DFCF]">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B18B35] mb-3">
              Flagship Boutique
            </span>
            <h2 className="font-display text-3xl sm:text-[2.1rem] font-semibold text-[#064442]">
              Visit Our Store
            </h2>
            <div className="w-14 h-px bg-[#B18B35] my-4" aria-hidden="true" />
            <p className="text-sm sm:text-[15px] text-[#6D716B] max-w-xs leading-relaxed">
              Explore our latest designer outfits and get a personalized fitting
              experience.
            </p>

            <div className="mt-5 space-y-1.5 text-sm text-[#172D2B]">
              <p className="inline-flex items-center justify-center gap-1.5 font-medium">
                <MapPin className="h-4 w-4 text-[#B18B35]" />
                <span>{BRAND.location}</span>
              </p>
              <p className="flex items-center justify-center gap-1.5 text-xs text-[#6D716B]">
                <Clock className="h-3.5 w-3.5 text-[#B18B35]" />
                <span>{BRAND.hours}</span>
              </p>
            </div>

            <a
              href={BRAND.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 h-11 px-7 rounded-full bg-[#064442] text-white text-sm font-medium hover:bg-[#0C5753] shadow-sm transition-all duration-200 group"
            >
              <span>Get Directions</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* Right: Boutique interior image */}
          <div className="relative lg:col-span-4 aspect-[4/3] lg:aspect-auto lg:min-h-[340px] overflow-hidden bg-[#F5EFE0]">
            <Image
              src="/images/boutique/interior.jpg"
              alt="Luxury bridal boutique interior with designer outfits on gold racks"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
