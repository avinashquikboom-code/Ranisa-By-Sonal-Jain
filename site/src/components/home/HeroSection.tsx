"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Crown,
  Tag,
  Sparkles,
  CalendarCheck,
} from "lucide-react";
import { HERO_BENEFITS, HERO_SLIDES } from "@/data/site";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const benefitIcons = [Crown, Tag, Sparkles, CalendarCheck];
const AUTOPLAY_INTERVAL_MS = 4000;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTabActive, setIsTabActive] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [timerResetKey, setTimerResetKey] = useState(0);

  const touchStartX = useRef<number | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroMediaParallaxRef = useRef<HTMLDivElement | null>(null);
  const totalSlides = HERO_SLIDES.length;

  // Subtle desktop-only scroll parallax for hero photography
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.innerWidth < 1024
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      if (heroMediaParallaxRef.current) {
        gsap.to(heroMediaParallaxRef.current, {
          y: 26,
          ease: "none",
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
    }, heroSectionRef);

    return () => ctx.revert();
  }, []);

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const normalized = (nextIndex + totalSlides) % totalSlides;
      setActiveIndex(normalized);
      setTimerResetKey((k) => k + 1);
    },
    [totalSlides]
  );

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
    setTimerResetKey((k) => k + 1);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    setTimerResetKey((k) => k + 1);
  }, [totalSlides]);

  // Respect user's reduced-motion preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Pause autoplay when browser tab is inactive
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabActive(!document.hidden);
    };
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  // Automatically change slide every 4 seconds; reset timer after manual navigation
  useEffect(() => {
    if (isHovered || !isTabActive || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [
    isHovered,
    isTabActive,
    prefersReducedMotion,
    timerResetKey,
    totalSlides,
  ]);

  // Mobile swipe gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) nextSlide();
      else prevSlide();
    }
  };

  const slide = HERO_SLIDES[activeIndex];

  return (
    <section
      ref={heroSectionRef}
      aria-label="Featured Collections"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full bg-[#FBF8F0] overflow-hidden border-b border-[#E7DFCF]"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center min-h-[580px] lg:min-h-[610px]">
        {/* Left Content (~50%) */}
        <div className="hero-content lg:col-span-6 px-5 sm:px-8 lg:pl-16 lg:pr-10 pt-8 pb-8 lg:py-14 flex flex-col justify-center order-2 lg:order-1 z-10">
          <div
            key={slide.id}
            className="min-h-[255px] sm:min-h-[275px] flex flex-col justify-center max-md:items-center w-full transition-all duration-[800ms] ease-out motion-reduce:transition-none"
          >
            <div className="hero-eyebrow flex flex-wrap items-center max-md:justify-center gap-2.5 mb-4">
              <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#B18B35]">
                <span className="h-px w-6 bg-[#B18B35]" aria-hidden="true" />
                {slide.eyebrow}
                <span className="md:hidden h-px w-6 bg-[#B18B35]" aria-hidden="true" />
              </span>
            </div>

            <h1 className="hero-title font-display text-[2.25rem] sm:text-5xl xl:text-[3.75rem] font-semibold leading-[1.1] tracking-tight">
              <span className="block text-[#064442]">
                {slide.headlineLine1}
              </span>
              <span className="block italic text-[#B18B35] font-medium mt-1">
                {slide.headlineLine2}
              </span>
            </h1>

            <p className="hero-description mt-5 text-[15px] sm:text-base text-[#6D716B] max-w-lg leading-relaxed">
              {slide.description}
            </p>

            <div className="hero-cta mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href={slide.ctaHref}
                className="inline-flex items-center justify-center gap-2.5 h-12 px-8 rounded-full bg-[#064442] text-white text-sm font-medium hover:bg-[#0C5753] shadow-md hover:shadow-lg transition-all duration-200 group"
              >
                <span>{slide.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* 4 Compact Benefits */}
          <div className="hero-features mt-7 pt-6 border-t border-[#E7DFCF] grid grid-cols-2 gap-x-4 gap-y-3.5 w-full max-w-lg text-left">
            {HERO_BENEFITS.map((benefit, idx) => {
              const Icon = benefitIcons[idx];
              return (
                <div key={benefit.id} className="flex items-center gap-2.5">
                  <span className="h-8 w-8 rounded-full bg-[#F3EAD3] flex items-center justify-center shrink-0">
                    <Icon
                      className="h-4 w-4 text-[#B18B35]"
                      strokeWidth={1.75}
                    />
                  </span>
                  <span className="text-xs sm:text-[13px] font-medium text-[#172D2B] leading-snug">
                    {benefit.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Editorial Model Image (~50%) seamlessly blended into #FBF8F0 */}
        <div className="lg:col-span-6 relative h-[380px] sm:h-[480px] lg:h-[620px] xl:h-[660px] w-full order-1 lg:order-2 overflow-hidden bg-[#FBF8F0]">
          <div
            ref={heroMediaParallaxRef}
            className="absolute inset-0 w-full h-full"
          >
            {HERO_SLIDES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={item.id}
                  aria-hidden={!isActive}
                  className={cn(
                    "absolute inset-0 w-full h-full transition-opacity duration-[800ms] ease-out motion-reduce:transition-none",
                    isActive
                      ? "opacity-100 z-10"
                      : "opacity-0 z-0 pointer-events-none"
                  )}
                >
                  {/* Desktop Banner Image */}
                  <div className="hidden sm:block relative w-full h-full">
                    <Image
                      src={item.desktopImage}
                      alt={item.imageAlt}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className={cn(
                        "object-cover",
                        item.objectPosition ?? "object-top"
                      )}
                    />
                  </div>
                  {/* Mobile Banner Image */}
                  <div className="sm:hidden relative w-full h-full">
                    <Image
                      src={item.mobileImage}
                      alt={item.imageAlt}
                      fill
                      priority={idx === 0}
                      sizes="100vw"
                      className={cn(
                        "object-cover",
                        item.objectPosition ?? "object-top"
                      )}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Seamless editorial gradient blend into #FBF8F0 ivory canvas */}
          <div
            className="hidden lg:block absolute inset-y-0 left-0 w-48 xl:w-64 pointer-events-none z-20"
            style={{
              background:
                "linear-gradient(90deg, #FBF8F0 0%, rgba(251,248,240,0.92) 18%, rgba(251,248,240,0.55) 45%, rgba(251,248,240,0.18) 72%, rgba(251,248,240,0) 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="hidden lg:block absolute inset-x-0 bottom-0 h-20 pointer-events-none z-20"
            style={{
              background:
                "linear-gradient(0deg, rgba(251,248,240,0.65) 0%, rgba(251,248,240,0) 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="lg:hidden absolute inset-x-0 bottom-0 h-24 pointer-events-none z-20"
            style={{
              background:
                "linear-gradient(0deg, #FBF8F0 0%, rgba(251,248,240,0.75) 40%, rgba(251,248,240,0) 100%)",
            }}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Centered Pagination Dots at Bottom of Hero */}
      <div
        role="tablist"
        aria-label="Hero slide pagination"
        className="hero-pagination w-full py-4 lg:py-0 lg:absolute lg:bottom-5 lg:left-1/2 lg:-translate-x-1/2 z-30 flex items-center justify-center gap-2.5"
      >
        {HERO_SLIDES.map((s, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to slide ${idx + 1}: ${s.headlineLine1}`}
              onClick={() => goToSlide(idx)}
              className={cn(
                "transition-all duration-300 rounded-full cursor-pointer",
                isActive
                  ? "w-7 h-2.5 bg-[#064442]"
                  : "w-2.5 h-2.5 bg-transparent border-[1.5px] border-[#064442]/55 hover:border-[#064442]"
              )}
            />
          );
        })}
      </div>

      {/* Left / Right Navigation Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="flex absolute left-2.5 sm:left-4 top-[180px] sm:top-[230px] lg:top-1/2 -translate-y-1/2 z-30 h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-white/90 backdrop-blur-sm border border-[#E7DFCF] items-center justify-center text-[#064442] hover:bg-[#064442] hover:text-white transition-colors shadow-sm cursor-pointer"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="flex absolute right-2.5 sm:right-4 top-[180px] sm:top-[230px] lg:top-1/2 -translate-y-1/2 z-30 h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-white/90 backdrop-blur-sm border border-[#E7DFCF] items-center justify-center text-[#064442] hover:bg-[#064442] hover:text-white transition-colors shadow-sm cursor-pointer"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </section>
  );
}
