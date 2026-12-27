"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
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

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const benefitIcons = [Crown, Tag, Sparkles, CalendarCheck];

export function HeroSection() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section
      aria-label="Featured Collections"
      className="relative w-full bg-[#F5EFE0] overflow-hidden border-b border-[#E7DFCF]"
    >
      <div
        className="relative"
        onMouseEnter={() => swiperRef.current?.autoplay?.stop()}
        onMouseLeave={() => swiperRef.current?.autoplay?.start()}
      >
        <Swiper
          modules={[Autoplay, Navigation, Pagination, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          loop
          speed={700}
          autoplay={{ delay: 5500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
          className="ranisa-hero-swiper w-full"
        >
          {HERO_SLIDES.map((slide, index) => (
            <SwiperSlide key={slide.id}>
              <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center min-h-[540px] sm:min-h-[580px] lg:min-h-[600px]">
                {/* Left Content (~50%) */}
                <div className="lg:col-span-6 px-5 sm:px-8 lg:pl-14 lg:pr-8 pt-10 pb-8 lg:py-14 flex flex-col justify-center order-2 lg:order-1 z-10">
                  <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#B18B35] mb-4">
                    <span className="h-px w-6 bg-[#B18B35]" aria-hidden="true" />
                    {slide.eyebrow}
                  </span>

                  <h1 className="font-display text-[2.35rem] sm:text-5xl xl:text-[3.85rem] font-semibold leading-[1.1] tracking-tight">
                    <span className="block text-[#064442]">
                      {slide.headlineLine1}
                    </span>
                    <span className="block italic text-[#B18B35] font-medium mt-1">
                      {slide.headlineLine2}
                    </span>
                  </h1>

                  <p className="mt-5 text-[15px] sm:text-base text-[#6D716B] max-w-lg leading-relaxed">
                    {slide.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <Link
                      href={slide.ctaHref}
                      className="inline-flex items-center gap-2.5 h-12 px-8 rounded-full bg-[#064442] text-white text-sm font-medium hover:bg-[#0C5753] shadow-md hover:shadow-lg transition-all duration-200 group"
                    >
                      <span>{slide.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                    <Link
                      href="/virtual-try-on"
                      className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-[#B18B35]/60 text-[#064442] text-sm font-medium hover:bg-[#F3EAD3]/70 transition-colors"
                    >
                      <Sparkles className="h-4 w-4 text-[#B18B35]" />
                      <span>Virtual Try-On</span>
                    </Link>
                  </div>

                  {/* 4 Compact Benefits */}
                  <div className="mt-8 pt-6 border-t border-[#E7DFCF] grid grid-cols-2 gap-x-4 gap-y-3.5 max-w-lg">
                    {HERO_BENEFITS.map((benefit, idx) => {
                      const Icon = benefitIcons[idx];
                      return (
                        <div
                          key={benefit.id}
                          className="flex items-center gap-2.5"
                        >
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

                {/* Right Editorial Model Image (~50%) */}
                <div className="lg:col-span-6 relative h-[340px] sm:h-[440px] lg:h-[600px] w-full order-1 lg:order-2 overflow-hidden">
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className={`object-cover ${slide.objectPosition ?? "object-top"}`}
                  />
                  {/* Soft warm edge blend on desktop */}
                  <div
                    className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#F5EFE0] to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <div
                    className="lg:hidden absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F5EFE0] to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Arrows */}
        <button
          type="button"
          onClick={() => swiperRef.current?.slidePrev()}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-3 lg:left-5 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-white/85 backdrop-blur-sm border border-[#E7DFCF] items-center justify-center text-[#064442] hover:bg-[#064442] hover:text-white transition-colors shadow-sm cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => swiperRef.current?.slideNext()}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-3 lg:right-5 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-white/85 backdrop-blur-sm border border-[#E7DFCF] items-center justify-center text-[#064442] hover:bg-[#064442] hover:text-white transition-colors shadow-sm cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
