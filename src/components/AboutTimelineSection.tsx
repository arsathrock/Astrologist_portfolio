import React from 'react';
import { Camera } from 'lucide-react';
import type { SiteProfile } from '../types/portfolio';
import { Reveal } from './ScrollReveal';

interface AboutTimelineSectionProps {
  profile: SiteProfile;
  mandalaPortrait: string;
  editMode: boolean;
  onReplaceMandalaPortrait: () => void;
}

export function AboutTimelineSection({
  profile,
  mandalaPortrait,
  editMode,
  onReplaceMandalaPortrait,
}: AboutTimelineSectionProps) {
  return (
    <section
      id="about"
      aria-label="About The Astrologer"
      className="w-full grid grid-cols-1 lg:grid-cols-2 min-h-[520px] items-stretch"
    >
      {/* Left Panel: Rich Kanchipuram Temple Maroon Silk */}
      <div
        className="px-6 sm:px-12 lg:px-16 py-14 sm:py-16 flex flex-col justify-center text-white overflow-hidden"
        style={{
          background: 'linear-gradient(155deg, #6A1B29 0%, #52131F 55%, #3B0C15 100%)',
        }}
      >
        <Reveal direction="left" className="max-w-[600px] lg:ml-auto lg:mr-6 w-full">
          <p className="text-[13px] italic font-medium text-[#E5C391] tracking-wide">
            About The Astrologer
          </p>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-[44px] font-bold text-[#FDF9F5] leading-[1.12]">
            Meet {profile.brandName}
          </h2>
          <p className="mt-2 text-[16px] italic font-semibold text-[#F4ECE2]">
            Navaratna Jothidar &amp; Nakshatra Jothidar
          </p>

          {/* Subtle ornamental diamond rule */}
          <div className="my-5 flex items-center gap-3" aria-hidden="true">
            <span className="w-10 h-[1px] bg-[#D9AE73]/65" />
            <span className="w-2 h-2 rotate-45 bg-[#D9AE73]" />
            <span className="w-16 h-[1px] bg-[#D9AE73]/40" />
          </div>

          <p className="text-[15px] leading-[1.72] text-[#FDF9F5]/95 font-normal">
            {profile.bioIntro}
          </p>
          <p className="mt-3.5 text-[14.5px] leading-[1.7] text-[#F4ECE2]/90 font-normal">
            {profile.bioExtended}
          </p>
        </Reveal>
      </div>

      {/* Right Panel: Deep Cocoa & Bronze-Framed Studio Portrait */}
      <div className="relative bg-[#241816] overflow-hidden min-h-[460px] lg:min-h-full flex items-center justify-center p-8 sm:p-12">

        <Reveal direction="right" delay={0.12} className="relative z-10 w-full max-w-[420px]">
          <div className="rounded-[26px] p-3 bg-gradient-to-b from-[#D9AE73]/75 via-[#A66E2E]/45 to-[#D9AE73]/30 shadow-[0_28px_64px_rgba(0,0,0,0.55)]">
            <div className="rounded-[20px] overflow-hidden bg-white aspect-[4/5]">
              <img
                src={mandalaPortrait}
                alt={`${profile.brandName} — Nakshatra & Navaratna Astrologer`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </Reveal>

        {editMode && (
          <button
            type="button"
            onClick={onReplaceMandalaPortrait}
            className="absolute top-5 right-5 z-20 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#6A1B29] hover:bg-[#4E121D] text-white text-xs font-semibold shadow-lg cursor-pointer"
          >
            <Camera className="w-3.5 h-3.5" />
            Replace About Portrait
          </button>
        )}
      </div>
    </section>
  );
}
