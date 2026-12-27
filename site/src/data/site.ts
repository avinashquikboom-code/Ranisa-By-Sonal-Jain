import type { FAQItem, HeroSlide, RentalPlan } from "@/types";

export const BRAND = {
  name: "RANISA",
  subname: "BY SONAL JAIN",
  fullName: "RANISA BY SONAL JAIN",
  location: "Vadodara, Gujarat",
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  email: "info@ranisabysonaljain.com",
  whatsappNumber: "919876543210",
  whatsappHref:
    "https://wa.me/919876543210?text=Hello%20Ranisa%20By%20Sonal%20Jain%2C%20I%20would%20like%20to%20inquire%20about%20outfit%20rentals.",
  instagramHref: "https://instagram.com",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Vadodara+Gujarat+India",
  hours: "Mon – Sun: 11:00 AM – 8:30 PM",
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    eyebrow: "DESIGNER OUTFITS ON RENT",
    promoLabel: "Bridal Edit • New Arrivals",
    headlineLine1: "Wear the Moment.",
    headlineLine2: "Rent the Elegance.",
    description:
      "Exclusive designer outfits for weddings, receptions, parties & every special occasion.",
    ctaLabel: "Explore Collection",
    ctaHref: "/collections",
    desktopImage: "/images/hero/hero-bridal.jpg",
    mobileImage: "/images/products/royal-bridal-lehenga.jpg",
    imageAlt: "Indian bride wearing maroon velvet zardosi bridal lehenga by Ranisa",
    objectPosition: "object-top",
  },
  {
    id: "slide-2",
    eyebrow: "COUTURE RECEPTION EDIT",
    promoLabel: "From ₹3,999 / 3 Days",
    headlineLine1: "Graceful Drapes.",
    headlineLine2: "Timeless Presence.",
    description:
      "Discover hand-beaded gowns and tailored silhouettes crafted for unforgettable evening soirées.",
    ctaLabel: "View Wedding Gowns",
    ctaHref: "/collections/wedding-gowns",
    desktopImage: "/images/products/elegant-evening-gown.jpg",
    mobileImage: "/images/products/elegant-evening-gown.jpg",
    imageAlt: "Champagne beaded reception evening gown",
    objectPosition: "object-top",
  },
  {
    id: "slide-3",
    eyebrow: "HERITAGE SILK & FESTIVE",
    promoLabel: "Pure Banarasi Weaves",
    headlineLine1: "Royal Tradition.",
    headlineLine2: "Effortless Luxury.",
    description:
      "From Banarasi weaves to pre-draped sarees, rent curated designer pieces at accessible prices.",
    ctaLabel: "Explore Sarees",
    ctaHref: "/collections/designer-sarees",
    desktopImage: "/images/products/designer-saree.jpg",
    mobileImage: "/images/products/designer-saree.jpg",
    imageAlt: "Deep teal Banarasi silk designer saree with gold zari",
    objectPosition: "object-top",
  },
  {
    id: "slide-4",
    eyebrow: "NAVRATRI & SANGEET EDIT",
    promoLabel: "Trending This Season",
    headlineLine1: "Vibrant Craft.",
    headlineLine2: "Made to Celebrate.",
    description:
      "Authentic Gujarati mirror-work chaniya cholis and bandhani drapes designed for joyful nights.",
    ctaLabel: "Shop Chaniya Choli",
    ctaHref: "/collections/chaniya-choli",
    desktopImage: "/images/products/traditional-chaniya-choli.jpg",
    mobileImage: "/images/products/traditional-chaniya-choli.jpg",
    imageAlt: "Mustard gold and maroon Gujarati mirror-work chaniya choli",
    objectPosition: "object-top",
  },
  {
    id: "slide-5",
    eyebrow: "DAY WEDDING & COCKTAIL",
    promoLabel: "Ivory Pearl Collection",
    headlineLine1: "Soft Shimmer.",
    headlineLine2: "Unforgettable You.",
    description:
      "Luminous ivory pearl-embroidered ensembles curated for sunlit pheras, engagements, and soirées.",
    ctaLabel: "Explore Party Wear",
    ctaHref: "/collections/party-wear",
    desktopImage: "/images/products/ivory-pearl-lehenga.jpg",
    mobileImage: "/images/products/ivory-pearl-lehenga.jpg",
    imageAlt: "Ivory silk pearl and sequin embroidered designer lehenga",
    objectPosition: "object-top",
  },
];

export const HERO_BENEFITS = [
  { id: "hb-1", label: "Premium Designer Outfits" },
  { id: "hb-2", label: "Rent at Affordable Price" },
  { id: "hb-3", label: "Hygienic & Well Maintained" },
  { id: "hb-4", label: "Flexible Rental Duration" },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: "Choose Your Outfit",
    description: "Browse & select from our exclusive collection",
    icon: "hanger" as const,
  },
  {
    step: 2,
    title: "Select Rental Dates",
    description: "Pick your event & rental duration",
    icon: "calendar" as const,
  },
  {
    step: 3,
    title: "Book & Pay",
    description: "Confirm your booking with a secure payment",
    icon: "card" as const,
  },
  {
    step: 4,
    title: "Wear & Return",
    description: "Enjoy your special occasion and return the outfit on time",
    icon: "dress" as const,
  },
];

export const WHY_RENT_BENEFITS = [
  {
    id: "wr-1",
    title: "Curated Designer Collection",
    icon: "crown" as const,
  },
  {
    id: "wr-2",
    title: "Perfect for Every Occasion",
    icon: "gem" as const,
  },
  {
    id: "wr-3",
    title: "Budget Friendly Rental Plans",
    icon: "wallet" as const,
  },
  {
    id: "wr-4",
    title: "Professionally Cleaned & Maintained",
    icon: "sparkles" as const,
  },
  {
    id: "wr-5",
    title: "Assured Quality & Fit",
    icon: "shield" as const,
  },
];

export const RENTAL_PLANS: RentalPlan[] = [
  {
    id: "plan-3",
    days: 3,
    title: "Classic 3-Day Rental",
    subtitle: "Ideal for weddings, receptions & cocktail evenings",
    multiplierLabel: "Base Rental Rate",
    depositRange: "₹2,500 – ₹5,000 refundable",
    popular: true,
    features: [
      "Pickup 1 day before your event date",
      "Wear on your celebration day with ease",
      "Complimentary dry-cleaning & steam press",
      "Minor fitting adjustments at our Vadodara boutique",
      "Return conveniently on day 3",
    ],
  },
  {
    id: "plan-5",
    days: 5,
    title: "Extended 5-Day Rental",
    subtitle: "Perfect for multi-day weddings & outstation guests",
    multiplierLabel: "~1.28× Base Rate",
    depositRange: "₹2,500 – ₹5,000 refundable",
    features: [
      "Extra travel buffer for destination celebrations",
      "Includes breathable garment cover & padded hanger",
      "Complimentary professional sanitization",
      "Custom blouse fitting assistance",
      "Priority boutique pickup slot",
    ],
  },
  {
    id: "plan-7",
    days: 7,
    title: "Destination 7-Day Rental",
    subtitle: "Best for royal destination weddings & festive weeks",
    multiplierLabel: "~1.52× Base Rate",
    depositRange: "₹2,500 – ₹5,000 refundable",
    features: [
      "Full week peace of mind with zero rush",
      "Ideal for travel across India",
      "Complimentary steam care & double dupatta styling advice",
      "Flexible return reminder notifications",
      "Dedicated styling consultant on WhatsApp",
    ],
  },
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    category: "Booking & Dates",
    question: "How far in advance should I book my designer outfit?",
    answer:
      "We recommend reserving bridal lehengas 3 to 8 weeks ahead of your wedding date, especially during peak wedding and Navratri seasons. Reception gowns, sarees, and festive wear can often be booked up to 48 hours prior subject to availability.",
  },
  {
    id: "faq-2",
    category: "Booking & Dates",
    question: "When do I pick up and return the outfit?",
    answer:
      "Your pickup is typically scheduled 1 day before your event date, giving you ample time for final checks. Return the outfit on the agreed final day of your 3, 5, or 7 day rental window.",
  },
  {
    id: "faq-3",
    category: "Pricing & Deposit",
    question: "How does the refundable security deposit work?",
    answer:
      "A refundable security deposit (₹2,500 to ₹5,000 depending on the outfit) is collected during booking. Once the outfit is returned on time and passes a quick boutique inspection, your deposit is refunded promptly within 2 to 3 business days.",
  },
  {
    id: "faq-4",
    category: "Pricing & Deposit",
    question: "Is dry-cleaning included in the rental price?",
    answer:
      "Yes! Every outfit is professionally dry-cleaned, sanitized, and steam-finished before delivery and after return. Please do not attempt to wash or iron the garment yourself.",
  },
  {
    id: "faq-5",
    category: "Sizing & Fitting",
    question: "Do you offer minor alterations for a personalized fit?",
    answer:
      "Yes. Our in-house Vadodara tailoring team performs temporary, non-destructive fitting adjustments so your lehenga or gown fits comfortably without harming the designer fabric.",
  },
  {
    id: "faq-6",
    category: "Sizing & Fitting",
    question: "Can I visit the boutique to try outfits before booking?",
    answer:
      "Absolutely. We warmly welcome walk-ins and private fitting appointments at our Vadodara boutique between 11:00 AM and 8:30 PM.",
  },
  {
    id: "faq-7",
    category: "Care & Return",
    question: "What happens if there is a minor stain or accidental tear?",
    answer:
      "Everyday wear and minor dust are completely covered. In case of deep stains, burns, or repairable tears, a fair repair assessment is deducted from the security deposit after transparently sharing photos with you.",
  },
  {
    id: "faq-8",
    category: "Care & Return",
    question: "Can I extend my rental duration after booking?",
    answer:
      "Extensions are possible if the outfit is not reserved by another bride or guest immediately after your dates. Contact our team on WhatsApp as early as possible to check availability.",
  },
];
