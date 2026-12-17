import React from 'react';
import { buildWhatsAppConsultUrl } from '../data/defaultData';
import type { SiteProfile } from '../types/portfolio';

interface StickyConversionBarProps {
  profile: SiteProfile;
  onConsultNow?: () => void;
  onOpenAssistant?: () => void;
}

export function StickyConversionBar({
  profile,
}: StickyConversionBarProps) {
  const tickerPhrase = `Consult ${profile.brandName} — Nakshatra Astrologer, Navaratna Specialist & Spiritual Guide.`;
  const repeatedPhrases = Array.from({ length: 8 }, () => tickerPhrase);
  const whatsappUrl = buildWhatsAppConsultUrl(
    profile.phone,
    'Horoscope Consultation'
  );

  return (
    <>
      {/* Fixed Bottom Conversion Bar */}
      <div
        role="region"
        aria-label="Quick consultation bar"
        className="fixed bottom-0 inset-x-0 z-30 h-[58px] bg-[#FDF9F5]/98 backdrop-blur-md border-t border-[#E8DACC] shadow-[0_-6px_24px_rgba(36,24,22,0.08)] flex items-center"
      >
        {/* Scrolling Marquee Text */}
        <div className="flex-1 overflow-hidden relative pr-4">
          <div className="animate-marquee items-center gap-10 whitespace-nowrap">
            {repeatedPhrases.map((text, idx) => (
              <span
                key={idx}
                className="text-[14px] sm:text-[15px] font-bold text-[#241816] tracking-tight"
              >
                {text}
              </span>
            ))}
          </div>
          {/* Soft fade mask on right edge before button */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#FDF9F5] to-transparent"
          />
        </div>

        {/* Right Action Cluster: Consult Now Pill */}
        <div className="flex items-center gap-3 pl-2 pr-4 sm:pr-6 shrink-0 bg-[#FDF9F5]">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 rounded-full bg-[#6A1B29] hover:bg-[#4E121D] text-white text-[13.5px] sm:text-[14.5px] font-bold shadow-[0_6px_18px_rgba(106,27,41,0.28)] transition-colors whitespace-nowrap cursor-pointer"
          >
            Consult Now
          </a>
        </div>
      </div>
    </>
  );
}
