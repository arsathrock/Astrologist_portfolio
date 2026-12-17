import React, { useState } from 'react';
import {
  Award,
  Building2,
  ChevronLeft,
  ChevronRight,
  Leaf,
  Music,
  X,
} from 'lucide-react';
import { LIFE_TIMELINE } from '../data/defaultData';
import type { SiteProfile, TimelineCategory } from '../types/portfolio';
import { Reveal } from './ScrollReveal';

interface LifeTimelineSectionProps {
  profile: SiteProfile;
}

const TIMELINE_TABS: TimelineCategory[] = [
  'All',
  'Music & Teaching',
  'Media & Awards',
  'Social Service',
  'Spiritual & Enterprise',
];

function getCategoryMeta(category: Exclude<TimelineCategory, 'All'>) {
  switch (category) {
    case 'Social Service':
      return {
        icon: Leaf,
        badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        dotBg: 'bg-emerald-700 ring-emerald-100',
        accentText: 'text-emerald-800',
      };
    case 'Media & Awards':
      return {
        icon: Award,
        badgeBg: 'bg-[#F4ECE2] text-[#A66E2E] border-[#DEC4A4]',
        dotBg: 'bg-[#A66E2E] ring-[#F4ECE2]',
        accentText: 'text-[#A66E2E]',
      };
    case 'Spiritual & Enterprise':
      return {
        icon: Building2,
        badgeBg: 'bg-[#6A1B29]/10 text-[#6A1B29] border-[#6A1B29]/25',
        dotBg: 'bg-[#6A1B29] ring-[#6A1B29]/15',
        accentText: 'text-[#6A1B29]',
      };
    default:
      return {
        icon: Music,
        badgeBg: 'bg-[#FDF9F5] text-[#241816] border-[#E8DACC]',
        dotBg: 'bg-[#241816] ring-[#E8DACC]',
        accentText: 'text-[#6A1B29]',
      };
  }
}

export function LifeTimelineSection(_props: LifeTimelineSectionProps) {
  const [activeCategory, setActiveCategory] = useState<TimelineCategory>('All');
  const [lightboxItemIdx, setLightboxItemIdx] = useState<number | null>(null);

  const visibleItems =
    activeCategory === 'All'
      ? LIFE_TIMELINE
      : LIFE_TIMELINE.filter((item) => item.category === activeCategory);

  const lightboxItem =
    lightboxItemIdx !== null ? visibleItems[lightboxItemIdx] ?? null : null;

  return (
    <section
      id="timeline"
      aria-label="Chronological Life, Music, Social Service and Spiritual Timeline"
      className="w-full bg-[#FDF9F5] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#E8DACC]"
    >
      <div className="max-w-[1180px] mx-auto">
        {/* Editorial Section Header */}
        <Reveal className="text-center max-w-[780px] mx-auto">
          <p className="text-[11.5px] font-bold tracking-[0.24em] text-[#6A1B29] uppercase">
            Journey &amp; Milestones
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-[44px] font-bold text-[#241816] tracking-tight leading-[1.15]">
            A Life of <span className="text-[#A66E2E]">Music, Service</span> &amp;{' '}
            <span className="text-[#6A1B29]">Vedic Heritage</span>
          </h2>
        </Reveal>

        {/* Key Headline Impact Numbers */}
        <Reveal delay={0.08}>
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {[
              { value: '25,000+', label: 'Music Students Mentored (15 Years)' },
              { value: '25,000+', label: 'Tree Saplings — Pasumai Thaambulam' },
              { value: '200+', label: 'State & Cultural Stages Judged' },
              { value: '100+ / 500+', label: 'Kumbabishekams & Grihapraveshams' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white border border-[#E8DACC] px-5 py-4 text-center shadow-[0_6px_22px_rgba(36,24,22,0.04)]"
              >
                <p className="font-serif text-2xl sm:text-[30px] font-bold text-[#6A1B29] tabular-nums leading-tight">
                  {stat.value}
                </p>
                <p className="mt-1 text-[12px] sm:text-[12.5px] font-medium text-[#6C5D58] leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Category Filter Bar */}
        <Reveal delay={0.12}>
          <div
            role="tablist"
            aria-label="Filter timeline milestones"
            className="mt-9 flex flex-wrap items-center justify-center gap-2"
          >
            {TIMELINE_TABS.map((tab) => {
              const isActive = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(tab);
                    setLightboxItemIdx(null);
                  }}
                  className={`px-4 sm:px-5 py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                    isActive
                      ? tab === 'Social Service'
                        ? 'bg-emerald-700 text-white shadow-sm'
                        : 'bg-[#6A1B29] text-white shadow-sm'
                      : 'bg-white text-[#6C5D58] border border-[#E8DACC] hover:border-[#A66E2E] hover:text-[#241816]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Vertical Editorial Timeline */}
        <div className="relative mt-14">
          {/* Center vertical spine on desktop, left rail on mobile */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 lg:left-1/2 lg:-translate-x-1/2 w-[2px] bg-gradient-to-b from-[#A66E2E] via-[#6A1B29]/45 to-[#A66E2E]"
          />

          <div className="space-y-10 sm:space-y-12">
            {visibleItems.map((item, idx) => {
              const meta = getCategoryMeta(item.category);
              const IconComp = meta.icon;
              const isEven = idx % 2 === 0;
              const isSocial = item.category === 'Social Service';

              return (
                <Reveal
                  key={item.id}
                  direction={isEven ? 'left' : 'right'}
                  delay={0.04}
                >
                  <article className="relative pl-12 lg:pl-0 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-14 items-center">
                    {/* Timeline Node Dot */}
                    <div
                      aria-hidden="true"
                      className={`absolute left-[9px] lg:left-1/2 lg:-translate-x-1/2 top-7 lg:top-1/2 lg:-translate-y-1/2 z-10 w-4 h-4 rounded-full ring-[6px] ${meta.dotBg} shadow-sm`}
                    />

                    {/* Photo Column */}
                    <div
                      className={`${
                        isEven ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                      }`}
                    >
                      <div
                        className={`relative group rounded-[22px] overflow-hidden bg-white p-2.5 border shadow-[0_14px_34px_rgba(36,24,22,0.07)] ${
                          isSocial
                            ? 'border-emerald-300/80 bg-emerald-50/30'
                            : 'border-[#E8DACC]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setLightboxItemIdx(idx)}
                          aria-label={`View full photo for ${item.title}`}
                          className="relative block w-full aspect-[16/10] rounded-[14px] overflow-hidden bg-[#1D1311] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6A1B29]"
                        >
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                              item.imageFit === 'contain'
                                ? 'object-contain bg-white p-4'
                                : item.imageFit === 'contain-dark'
                                ? 'object-contain bg-[#1D1311]'
                                : `object-cover ${item.objectPosition ?? 'object-top'}`
                            }`}
                          />
                        </button>

                        {/* Optional Secondary Inset Photo Thumbnail */}
                        {item.secondaryImage && (
                          <div className="mt-2.5 flex items-center gap-3 px-1.5 pb-0.5">
                            <img
                              src={item.secondaryImage}
                              alt={item.secondaryAlt ?? item.title}
                              referrerPolicy="no-referrer"
                              className="w-14 h-11 rounded-lg object-cover border border-[#E8DACC] shrink-0 bg-white"
                            />
                            <p className="text-[12px] text-[#6C5D58] leading-snug line-clamp-2">
                              {item.secondaryAlt}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Narrative Column */}
                    <div
                      className={`${
                        isEven ? 'lg:order-2 lg:pl-6' : 'lg:order-1 lg:pr-6'
                      }`}
                    >
                      <div
                        className={`rounded-[22px] bg-white p-6 sm:p-7 border shadow-[0_10px_30px_rgba(36,24,22,0.05)] ${
                          isSocial
                            ? 'border-emerald-200 ring-1 ring-emerald-100'
                            : 'border-[#E8DACC]'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          {item.id === 'tl-enterprise' && (
                            <span
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase border ${meta.badgeBg}`}
                            >
                              <IconComp className="w-3.5 h-3.5" />
                              {item.category}
                            </span>
                          )}

                          {item.accentLabel && (
                            <span className={`text-[12px] font-bold ${meta.accentText}`}>
                              {item.accentLabel}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3.5 font-serif text-[22px] sm:text-[26px] font-bold text-[#241816] leading-snug">
                          {item.title}
                        </h3>

                        <p className="mt-1 text-[13.5px] font-semibold text-[#A66E2E]">
                          {item.subtitle}
                        </p>

                        {item.description && (
                          <p className="mt-3 text-[14.5px] leading-[1.7] text-[#574945]">
                            {item.description}
                          </p>
                        )}

                        {item.highlights.length > 0 && (
                          <ul className="mt-4 pt-4 border-t border-[#F4ECE2] space-y-2">
                            {item.highlights.map((hl) => (
                              <li
                                key={hl}
                                className="flex items-start gap-2.5 text-[13.5px] text-[#241816] leading-snug"
                              >
                                <span
                                  aria-hidden="true"
                                  className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                                    isSocial ? 'bg-emerald-600' : 'bg-[#A66E2E]'
                                  }`}
                                />
                                <span>{hl}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox for Timeline Photos */}
      {lightboxItem && lightboxItemIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Timeline milestone photo preview"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxItemIdx(null)}
        >
          <div
            className="relative max-w-[760px] w-full bg-[#241816] rounded-2xl overflow-hidden border border-[#A66E2E]/30 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItemIdx(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="bg-black flex items-center justify-center max-h-[70vh]">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
            <div className="p-5 text-white flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#D9AE73]">
                  {lightboxItem.period} · {lightboxItem.category}
                </p>
                <h3 className="mt-1 font-serif text-lg sm:text-xl font-bold">
                  {lightboxItem.title}
                </h3>
                <p className="mt-0.5 text-sm text-white/75">{lightboxItem.subtitle}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItemIdx(
                      (lightboxItemIdx - 1 + visibleItems.length) % visibleItems.length
                    )
                  }
                  aria-label="Previous milestone photo"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItemIdx((lightboxItemIdx + 1) % visibleItems.length)
                  }
                  aria-label="Next milestone photo"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
