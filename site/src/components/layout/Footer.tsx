"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import { faInstagram, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { RanisaLogo } from "@/components/ui/RanisaLogo";
import { BRAND } from "@/data/site";

export function Footer() {
  const year = 2026;

  return (
    <footer className="relative bg-[#064442] text-white overflow-hidden">
      {/* Subtle decorative floral gold watermark on left */}
      <svg
        viewBox="0 0 260 260"
        className="pointer-events-none absolute -left-16 -bottom-14 w-64 h-64 text-[#B18B35]/12"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="130" cy="130" r="90" stroke="currentColor" strokeWidth="1" />
        <circle
          cx="130"
          cy="130"
          r="65"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        {Array.from({ length: 12 }).map((_, i) => (
          <ellipse
            key={i}
            cx="130"
            cy="55"
            rx="16"
            ry="38"
            stroke="currentColor"
            strokeWidth="1"
            transform={`rotate(${i * 30} 130 130)`}
          />
        ))}
        <circle cx="130" cy="130" r="18" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      {/* Top thin gold rule */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#064442] via-[#B18B35] to-[#064442]" />

      <div className="relative w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16 py-12 sm:py-14 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr_0.9fr] gap-8 lg:gap-6 items-start"
        >
          {/* Column 1: Brand */}
          <div className="flex flex-col items-center text-center md:col-span-3 lg:col-span-1 lg:pr-4">
            <RanisaLogo variant="light" size="md" />
            <p className="mt-4 text-sm text-white/75 leading-relaxed max-w-xs mx-auto">
              Luxury designer outfits available for rent for weddings,
              receptions, festivals, and cherished celebrations in Vadodara.
            </p>
          </div>

          {/* Mobile 2-column wrapper for Quick Links + Information (unwrapped via md:contents) */}
          <div className="grid grid-cols-2 gap-6 md:contents">
            {/* Column 2: Quick Links */}
            <div className="text-center md:text-left lg:border-l lg:border-[#B18B35]/25 lg:pl-7">
              <h3 className="font-display text-base font-semibold text-[#D4B86A] tracking-wide mb-3.5">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm text-white/85">
                <li>
                  <Link href="/" className="hover:text-[#D4B86A] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections"
                    className="hover:text-[#D4B86A] transition-colors"
                  >
                    Collections
                  </Link>
                </li>
                <li>
                  <Link
                    href="/rental-plans"
                    className="hover:text-[#D4B86A] transition-colors"
                  >
                    Rental Plans
                  </Link>
                </li>
                <li>
                  <Link
                    href="/virtual-try-on"
                    className="hover:text-[#D4B86A] transition-colors"
                  >
                    Virtual Try-On
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Information */}
            <div className="text-center md:text-left lg:border-l lg:border-[#B18B35]/25 lg:pl-7">
              <h3 className="font-display text-base font-semibold text-[#D4B86A] tracking-wide mb-3.5">
                Information
              </h3>
              <ul className="space-y-2.5 text-sm text-white/85">
                <li>
                  <Link
                    href="/how-it-works"
                    className="hover:text-[#D4B86A] transition-colors"
                  >
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link
                    href="/policies/rental-policy"
                    className="hover:text-[#D4B86A] transition-colors"
                  >
                    Rental Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/policies/terms"
                    className="hover:text-[#D4B86A] transition-colors"
                  >
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    href="/policies/faqs"
                    className="hover:text-[#D4B86A] transition-colors"
                  >
                    FAQs
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 4: Contact Us */}
          <div className="md:text-left lg:border-l lg:border-[#B18B35]/25 lg:pl-7">
            <h3 className="font-display text-base font-semibold text-[#D4B86A] tracking-wide mb-3.5 text-center md:text-left">
              Contact Us
            </h3>
            <ul className="space-y-2.5 md:space-y-3 text-sm text-white/85">
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="flex md:inline-flex items-center justify-center md:justify-start gap-2.5 w-full md:w-auto px-4 py-2.5 md:p-0 rounded-xl md:rounded-none border border-[#D4B86A]/25 md:border-0 bg-white/5 md:bg-transparent hover:text-[#D4B86A] transition-colors"
                >
                  <FontAwesomeIcon
                    icon={faPhone}
                    className="h-3.5 w-3.5 text-[#D4B86A] shrink-0"
                  />
                  <span>{BRAND.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex md:inline-flex items-center justify-center md:justify-start gap-2.5 w-full md:w-auto px-4 py-2.5 md:p-0 rounded-xl md:rounded-none border border-[#D4B86A]/25 md:border-0 bg-white/5 md:bg-transparent hover:text-[#D4B86A] transition-colors break-all"
                >
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="h-3.5 w-3.5 text-[#D4B86A] shrink-0"
                  />
                  <span>{BRAND.email}</span>
                </a>
              </li>
              <li>
                <div className="flex md:inline-flex items-center justify-center md:justify-start gap-2.5 w-full md:w-auto px-4 py-2.5 md:p-0 rounded-xl md:rounded-none border border-[#D4B86A]/25 md:border-0 bg-white/5 md:bg-transparent">
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    className="h-3.5 w-3.5 text-[#D4B86A] shrink-0"
                  />
                  <span>{BRAND.location}</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 5: Follow Us */}
          <div className="flex flex-col items-center text-center md:col-span-3 lg:col-span-1 lg:items-start lg:text-left lg:border-l lg:border-[#B18B35]/25 lg:pl-7">
            <h3 className="font-display text-base font-semibold text-[#D4B86A] tracking-wide mb-3.5">
              Follow Us
            </h3>
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <a
                href={BRAND.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Ranisa on Instagram"
                className="h-10 w-10 rounded-full border border-[#D4B86A]/50 flex items-center justify-center text-white hover:bg-[#B18B35] hover:border-[#B18B35] transition-colors"
              >
                <FontAwesomeIcon icon={faInstagram} className="h-4 w-4" />
              </a>
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Ranisa on WhatsApp"
                className="h-10 w-10 rounded-full border border-[#D4B86A]/50 flex items-center justify-center text-white hover:bg-[#B18B35] hover:border-[#B18B35] transition-colors"
              >
                <FontAwesomeIcon icon={faWhatsapp} className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-xs text-white/65">{BRAND.hours}</p>
          </div>
        </motion.div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 lg:mt-12 pt-6 border-t border-[#B18B35]/25 flex flex-col lg:flex-row items-center justify-between gap-3 text-center lg:text-left text-xs text-white/70">
          <p>
            © {year} {BRAND.fullName}. All rights reserved.
          </p>
          <div className="flex items-center justify-center gap-5">
            <Link
              href="/policies/privacy-policy"
              className="hover:text-[#D4B86A] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/policies/terms"
              className="hover:text-[#D4B86A] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
