"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { STORE_INFO } from "@/data/products";

const SLIDES = [
  {
    id: 1,
    image: "/banners/delhi-vape-banner-1.webp",
    mobileImage: "/banners/delhi-vape-mobile-1.webp",
    alt: "Authentic disposable vapes, pod systems and premium e-liquids in Delhi",
    title: "Premium Vapes in Delhi",
    subtitle: "Fast 30-60 Min Express Delivery Across All Delhi Localities",
  },
  {
    id: 2,
    image: "/banners/delhi-vape-banner-2.webp",
    mobileImage: "/banners/delhi-vape-mobile-2.webp",
    alt: "Express 30-60 minute doorstep vape delivery across Delhi NCR",
    title: "Express 30-60 Min Delivery",
    subtitle: "100% Genuine Scratch Code Verified Products in Delhi",
  },
  {
    id: 3,
    image: "/banners/delhi-vape-banner-3.webp",
    mobileImage: "/banners/delhi-vape-mobile-3.webp",
    alt: "Buy genuine vapes and pod kits with Doorstep UPI in Delhi",
    title: "Wide Range of Pods & Liquids",
    subtitle: "Doorstep Doorstep UPI & UPI Accepted Across Delhi",
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 4000);
  };

  // Auto-slide continuously every 4 seconds
  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const goToNext = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    resetTimer();
  };

  const goToPrev = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
    resetTimer();
  };

  const goToSlide = (idx: number, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setCurrentSlide(idx);
    resetTimer();
  };

  // Mobile swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goToNext();
      else goToPrev();
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="relative w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-[96px] sm:pt-[108px] lg:pt-[116px]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* 100% Full Display Screen Width Edge-to-Edge Banner Container */}
      <div className="relative w-full aspect-[1098/1432] sm:aspect-[1953/805] overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl border border-slate-800/20 bg-slate-950">
        {/* Slides (Clickable to WhatsApp Order) */}
        {SLIDES.map((slide, index) => {
          const isActive = currentSlide === index;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <a
                href={`https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
                  "Hi Vape Shop Delhi! I want to order from the website banner."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Click to Order via WhatsApp"
                className="block w-full h-full cursor-pointer relative"
              >
                {/* Desktop Banner (Hidden on Mobile) */}
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  quality={85}
                  className={`object-cover object-center w-full h-full select-none ${
                    slide.mobileImage ? "hidden sm:block" : ""
                  }`}
                  sizes="100vw"
                />

                {/* Mobile Phone Banner (Visible only on Mobile) */}
                {slide.mobileImage && (
                  <Image
                    src={slide.mobileImage}
                    alt={slide.alt}
                    fill
                    priority={index === 0}
                    quality={85}
                    className="object-cover object-center w-full h-full select-none block sm:hidden"
                    sizes="100vw"
                  />
                )}
              </a>
            </div>
          );
        })}

        {/* Navigation Arrows & Dots */}
        {SLIDES.length > 1 && (
          <>
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous Slide"
              className="absolute left-3 sm:left-6 md:left-10 top-1/2 -translate-y-1/2 z-40 h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-slate-950/60 hover:bg-orange-600 text-white shadow-2xl backdrop-blur-md flex items-center justify-center transition-all opacity-85 hover:opacity-100 cursor-pointer border border-white/25 active:scale-90"
            >
              <ChevronLeft className="h-6 w-6 stroke-[2.5]" />
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Next Slide"
              className="absolute right-3 sm:right-6 md:right-10 top-1/2 -translate-y-1/2 z-40 h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-slate-950/60 hover:bg-orange-600 text-white shadow-2xl backdrop-blur-md flex items-center justify-center transition-all opacity-85 hover:opacity-100 cursor-pointer border border-white/25 active:scale-90"
            >
              <ChevronRight className="h-6 w-6 stroke-[2.5]" />
            </button>

            <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 bg-slate-950/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/25">
              {SLIDES.map((slide, index) => {
                const isActive = currentSlide === index;
                return (
                  <button
                    type="button"
                    key={slide.id}
                    onClick={(e) => goToSlide(index, e)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`transition-all duration-300 rounded-full cursor-pointer ${
                      isActive
                        ? "w-7 h-2 bg-gradient-to-r from-orange-500 to-amber-500 shadow-sm"
                        : "w-2 h-2 bg-white/60 hover:bg-white"
                    }`}
                  />
                );
              })}
            </div>
          </>
        )}
      </div>

    </div>
  );
}
