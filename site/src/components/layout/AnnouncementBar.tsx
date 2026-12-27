"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import { faInstagram, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { BRAND } from "@/data/site";

const ANNOUNCEMENT_TEXT =
  "Premium Designer Outfits on Rent for Weddings, Parties & Special Occasions";

function MarqueeTrack({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex items-center shrink-0 whitespace-nowrap"
    >
      {Array.from({ length: 3 }).map((_, i) => (
        <span
          key={i}
          className="inline-flex items-center gap-6 pr-6 text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-white/95"
        >
          <span>{ANNOUNCEMENT_TEXT}</span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rotate-45 bg-[#D4B86A] shrink-0"
          />
        </span>
      ))}
    </div>
  );
}

export function AnnouncementBar() {
  return (
    <div className="bg-[#064442] text-white">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16 h-9 flex items-center justify-between gap-4">
        {/* Left: Location */}
        <div className="hidden md:flex items-center gap-1.5 text-[11px] text-white/90 shrink-0">
          <FontAwesomeIcon
            icon={faLocationDot}
            className="h-3 w-3 text-[#D4B86A]"
          />
          <span>{BRAND.location}</span>
        </div>

        {/* Center: Seamless Duplicated Right-to-Left Marquee */}
        <div className="flex-1 min-w-0 overflow-hidden">
          <div className="animate-ranisa-marquee flex items-center">
            <MarqueeTrack />
            <MarqueeTrack ariaHidden />
          </div>
        </div>

        {/* Right: Phone + Socials */}
        <div className="hidden sm:flex items-center gap-3.5 text-[11px] shrink-0">
          <a
            href={BRAND.phoneHref}
            className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#D4B86A] transition-colors"
          >
            <FontAwesomeIcon
              icon={faPhone}
              className="h-2.5 w-2.5 text-[#D4B86A]"
            />
            <span className="hidden lg:inline">{BRAND.phone}</span>
          </a>
          <span
            className="h-3 w-px bg-white/20 hidden lg:block"
            aria-hidden="true"
          />
          <a
            href={BRAND.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-white/90 hover:text-[#D4B86A] transition-colors"
          >
            <FontAwesomeIcon icon={faInstagram} className="h-3.5 w-3.5" />
          </a>
          <a
            href={BRAND.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="text-white/90 hover:text-[#D4B86A] transition-colors"
          >
            <FontAwesomeIcon icon={faWhatsapp} className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
