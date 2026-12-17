import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HERO_ROLE_LINE, HERO_SLIDE_IMAGES } from '../data/defaultData';
import type { SiteProfile } from '../types/portfolio';

interface HeroBannerProps {
  profile: SiteProfile;
  heroPortrait: string;
  editMode: boolean;
  onReplaceHeroPhoto: () => void;
  onBookNow: (defaultService?: string) => void;
  onOpenAssistant?: () => void;
}

export function HeroBanner({
  profile,
}: HeroBannerProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDE_IMAGES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused, slideIdx]);

  const currentSlide = HERO_SLIDE_IMAGES[slideIdx];

  const handlePrev = () =>
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDE_IMAGES.length) % HERO_SLIDE_IMAGES.length);
  const handleNext = () =>
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDE_IMAGES.length);

  return (
    <section
      id="home"
      aria-label={`${profile.brandName} Hero Slideshow`}
      className="relative w-full bg-[#241816] overflow-hidden"
    >
      {/* Full-Width 16:9 Banner Slideshow */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative w-full bg-[#241816]"
      >
        <div className="relative w-full max-w-[min(100%,calc(82vh*16/9))] mx-auto aspect-[16/9] overflow-hidden bg-[#241816]">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentSlide.src}
              src={currentSlide.src}
              alt={currentSlide.alt}
              referrerPolicy="no-referrer"
              initial={{ opacity: 0.25, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover object-center select-none"
            />
          </AnimatePresence>

          {/* Subtle Bottom Vignette so Dots Stay Crisp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#241816]/80 via-[#241816]/25 to-transparent"
          />

          {/* Left / Right Slide Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous hero banner"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#241816]/55 hover:bg-[#6A1B29]/85 text-white backdrop-blur-xs border border-[#D9AE73]/40 flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next hero banner"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#241816]/55 hover:bg-[#6A1B29]/85 text-white backdrop-blur-xs border border-[#D9AE73]/40 flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Bottom Center Slide Dots */}
          <div className="absolute bottom-3.5 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#241816]/60 backdrop-blur-xs border border-[#D9AE73]/25">
            {HERO_SLIDE_IMAGES.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setSlideIdx(idx)}
                aria-label={`View slide ${idx + 1}: ${slide.label}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === slideIdx
                    ? 'w-7 bg-[#D9AE73]'
                    : 'w-2 bg-white/55 hover:bg-white/85'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Seamless Editorial Identity & Specialty Strip Below Banner */}
      <div
        className="w-full px-4 sm:px-6 lg:px-8 pt-7 pb-8"
        style={{
          background:
            'linear-gradient(180deg, #241816 0%, #42121B 42%, #FDF9F5 100%)',
        }}
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="rounded-2xl bg-[#FFFFFF]/96 backdrop-blur-md border border-[#DEC4A4] shadow-[0_14px_38px_rgba(36,24,22,0.14)] px-5 sm:px-8 py-5 sm:py-6">
            <div className="text-center max-w-[820px] mx-auto">
              <h1 className="font-serif text-2xl sm:text-[30px] font-bold text-[#241816] leading-tight">
                {profile.brandName}
              </h1>
              <p className="mt-1 text-[12.5px] sm:text-[13.5px] font-semibold text-[#6A1B29] tracking-wide">
                {HERO_ROLE_LINE}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
