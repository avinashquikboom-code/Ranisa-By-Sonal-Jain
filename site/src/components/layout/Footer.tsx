"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faLocationDot,
  faHouse,
  faShirt,
  faCalendarDays,
  faWandMagicSparkles,
  faCircleInfo,
  faFileLines,
  faCircleQuestion,
  faClock,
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

          {/* Mobile 2-column wrapper for Quick Links + Information (unwrapped on md+) */}
          <div className="grid grid-cols-[1fr_auto_1fr] gap-x-4 md:contents">
            {/* Column 2: Quick Links */}
            <div className="text-left lg:border-l lg:border-[#B18B35]/25 lg:pl-7">
              <h3 className="font-display text-base font-semibold text-[#D4B86A] tracking-wide mb-3.5">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-[13px] sm:text-sm text-white/85">
                <li>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 hover:text-[#D4B86A] transition-colors"
                  >
                    <FontAwesomeIcon
                      icon={faHouse}
                      className="h-3.5 w-3.5 text-[#D4B86A] shrink-0 md:hidden"
                      aria-hidden="true"
                    />
                    <span>Home</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections"
                    className="inline-flex items-center gap-2 hover:text-[#D4B86A] transition-colors"
                  >
                    <FontAwesomeIcon
                      icon={faShirt}
                      className="h-3.5 w-3.5 text-[#D4B86A] shrink-0 md:hidden"
                      aria-hidden="true"
                    />
                    <span>Collections</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/rental-plans"
                    className="inline-flex items-center gap-2 hover:text-[#D4B86A] transition-colors"
                  >
                    <FontAwesomeIcon
                      icon={faCalendarDays}
                      className="h-3.5 w-3.5 text-[#D4B86A] shrink-0 md:hidden"
                      aria-hidden="true"
                    />
                    <span>Rental Plans</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/virtual-try-on"
                    className="inline-flex items-center gap-2 hover:text-[#D4B86A] transition-colors"
                  >
                    <FontAwesomeIcon
                      icon={faWandMagicSparkles}
                      className="h-3.5 w-3.5 text-[#D4B86A] shrink-0 md:hidden"
                      aria-hidden="true"
                    />
                    <span>Virtual Try-On</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Subtle vertical gold divider on mobile only */}
            <div
              className="md:hidden w-px self-stretch bg-gradient-to-b from-transparent via-[#B18B35]/45 to-transparent"
              aria-hidden="true"
            />

            {/* Column 3: Information */}
            <div className="text-left lg:border-l lg:border-[#B18B35]/25 lg:pl-7">
              <h3 className="font-display text-base font-semibold text-[#D4B86A] tracking-wide mb-3.5">
                Information
              </h3>
              <ul className="space-y-2.5 text-[13px] sm:text-sm text-white/85">
                <li>
                  <Link
                    href="/how-it-works"
                    className="inline-flex items-center gap-2 hover:text-[#D4B86A] transition-colors"
                  >
                    <FontAwesomeIcon
                      icon={faCircleInfo}
                      className="h-3.5 w-3.5 text-[#D4B86A] shrink-0 md:hidden"
                      aria-hidden="true"
                    />
                    <span>How It Works</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/policies/rental-policy"
                    className="inline-flex items-center gap-2 hover:text-[#D4B86A] transition-colors"
                  >
                    <FontAwesomeIcon
                      icon={faFileLines}
                      className="h-3.5 w-3.5 text-[#D4B86A] shrink-0 md:hidden"
                      aria-hidden="true"
                    />
                    <span>Rental Policy</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/policies/terms"
                    className="inline-flex items-center gap-2 hover:text-[#D4B86A] transition-colors"
                  >
                    <FontAwesomeIcon
                      icon={faFileLines}
                      className="h-3.5 w-3.5 text-[#D4B86A] shrink-0 md:hidden"
                      aria-hidden="true"
                    />
                    <span>Terms &amp; Conditions</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/policies/faqs"
                    className="inline-flex items-center gap-2 hover:text-[#D4B86A] transition-colors"
                  >
                    <FontAwesomeIcon
                      icon={faCircleQuestion}
                      className="h-3.5 w-3.5 text-[#D4B86A] shrink-0 md:hidden"
                      aria-hidden="true"
                    />
                    <span>FAQs</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 4: Contact Us */}
          <div className="md:text-left lg:border-l lg:border-[#B18B35]/25 lg:pl-7">
            <h3 className="font-display text-base font-semibold text-[#D4B86A] tracking-wide mb-3.5 text-left">
              Contact Us
            </h3>
            <ul className="space-y-2.5 md:space-y-3 text-sm text-white/85">
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="flex md:inline-flex items-center justify-start gap-3 w-full md:w-auto min-h-[44px] md:min-h-0 px-4 py-2.5 md:p-0 rounded-xl md:rounded-none border border-[#D4B86A]/35 md:border-0 bg-white/5 md:bg-transparent hover:text-[#D4B86A] transition-colors"
                >
                  <FontAwesomeIcon
                    icon={faPhone}
                    className="h-3.5 w-3.5 text-[#D4B86A] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{BRAND.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex md:inline-flex items-center justify-start gap-3 w-full md:w-auto min-h-[44px] md:min-h-0 px-4 py-2.5 md:p-0 rounded-xl md:rounded-none border border-[#D4B86A]/35 md:border-0 bg-white/5 md:bg-transparent hover:text-[#D4B86A] transition-colors break-all"
                >
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="h-3.5 w-3.5 text-[#D4B86A] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{BRAND.email}</span>
                </a>
              </li>
              <li>
                <div className="flex md:inline-flex items-center justify-start gap-3 w-full md:w-auto min-h-[44px] md:min-h-0 px-4 py-2.5 md:p-0 rounded-xl md:rounded-none border border-[#D4B86A]/35 md:border-0 bg-white/5 md:bg-transparent">
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    className="h-3.5 w-3.5 text-[#D4B86A] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{BRAND.location}</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 5: Follow Us */}
          <div className="flex flex-col items-center text-center md:col-span-3 lg:col-span-1 lg:items-start lg:text-left lg:border-l lg:border-[#B18B35]/25 lg:pl-7">
            <div className="flex items-center justify-center lg:justify-start gap-3 w-full mb-3.5">
              <span
                className="md:hidden h-px flex-1 max-w-[64px] bg-gradient-to-r from-transparent to-[#D4B86A]/65"
                aria-hidden="true"
              />
              <h3 className="font-display text-base font-semibold text-[#D4B86A] tracking-wide whitespace-nowrap">
                Follow Us
              </h3>
              <span
                className="md:hidden h-px flex-1 max-w-[64px] bg-gradient-to-l from-transparent to-[#D4B86A]/65"
                aria-hidden="true"
              />
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-3">
              <a
                href={BRAND.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Ranisa on Instagram"
                className="h-10 w-10 rounded-full border border-[#D4B86A]/60 flex items-center justify-center text-white hover:bg-[#B18B35] hover:border-[#B18B35] transition-colors"
              >
                <FontAwesomeIcon icon={faInstagram} className="h-4 w-4" />
              </a>
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Ranisa on WhatsApp"
                className="h-10 w-10 rounded-full border border-[#D4B86A]/60 flex items-center justify-center text-white hover:bg-[#B18B35] hover:border-[#B18B35] transition-colors"
              >
                <FontAwesomeIcon icon={faWhatsapp} className="h-4 w-4" />
              </a>
            </div>

            {/* Mobile: outlined store timings pill; Tablet/Desktop: plain text */}
            <p className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4B86A]/40 bg-white/5 text-xs text-white/85 whitespace-nowrap md:px-0 md:py-0 md:border-0 md:bg-transparent md:text-white/65 md:whitespace-normal">
              <FontAwesomeIcon
                icon={faClock}
                className="h-3 w-3 text-[#D4B86A] shrink-0 md:hidden"
                aria-hidden="true"
              />
              <span>{BRAND.hours}</span>
            </p>
          </div>
        </motion.div>

        {/* Mobile ornamental gold lotus divider */}
        <div
          className="md:hidden mt-9 flex items-center justify-center gap-3"
          aria-hidden="true"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B18B35]/60" />
          <svg
            viewBox="0 0 36 22"
            fill="none"
            className="w-8 h-5 text-[#D4B86A] shrink-0"
          >
            <path
              d="M18 3C20.5 8 20.5 14 18 19C15.5 14 15.5 8 18 3Z"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="rgba(212,184,106,0.18)"
            />
            <path
              d="M18 19C12 16 8 11 6 6C11 7 15 11 18 19Z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <path
              d="M18 19C24 16 28 11 30 6C25 7 21 11 18 19Z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <line
              x1="4"
              y1="20"
              x2="32"
              y2="20"
              stroke="currentColor"
              strokeWidth="0.9"
            />
          </svg>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B18B35]/60" />
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-5 md:mt-10 lg:mt-12 md:pt-6 md:border-t md:border-[#B18B35]/25 flex flex-col lg:flex-row items-center justify-between gap-3 text-center lg:text-left text-xs text-white/70">
          <p>
            © {year} {BRAND.fullName}. All rights reserved.
          </p>
          <div className="flex items-center justify-center gap-4 md:gap-5">
            <Link
              href="/policies/privacy-policy"
              className="hover:text-[#D4B86A] transition-colors"
            >
              Privacy Policy
            </Link>
            <span
              className="md:hidden h-3 w-px bg-[#D4B86A]/45"
              aria-hidden="true"
            />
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
