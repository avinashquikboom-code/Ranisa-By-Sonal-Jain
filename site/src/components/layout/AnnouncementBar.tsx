"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faPhone, faStar } from "@fortawesome/free-solid-svg-icons";
import { faInstagram, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { BRAND } from "@/data/site";

export function AnnouncementBar() {
  return (
    <div className="bg-[#064442] text-white text-[11px] sm:text-xs">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16 h-9 flex items-center justify-between gap-3">
        {/* Left: Location */}
        <div className="hidden md:flex items-center gap-1.5 text-white/90 shrink-0">
          <FontAwesomeIcon
            icon={faLocationDot}
            className="h-3 w-3 text-[#D4B86A]"
          />
          <span>{BRAND.location}</span>
        </div>

        {/* Center: Message */}
        <p className="text-center mx-auto truncate font-medium tracking-wide text-white/95 inline-flex items-center gap-2">
          <FontAwesomeIcon icon={faStar} className="h-2.5 w-2.5 text-[#D4B86A] shrink-0" aria-hidden="true" />
          <span>
            Premium Designer Outfits on Rent for Weddings, Parties &amp; Special
            Occasions
          </span>
          <FontAwesomeIcon icon={faStar} className="h-2.5 w-2.5 text-[#D4B86A] shrink-0" aria-hidden="true" />
        </p>

        {/* Right: Phone + Socials */}
        <div className="hidden sm:flex items-center gap-3.5 shrink-0">
          <a
            href={BRAND.phoneHref}
            className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#D4B86A] transition-colors"
          >
            <FontAwesomeIcon icon={faPhone} className="h-2.5 w-2.5 text-[#D4B86A]" />
            <span className="hidden lg:inline">{BRAND.phone}</span>
          </a>
          <span className="h-3 w-px bg-white/20 hidden lg:block" aria-hidden="true" />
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
