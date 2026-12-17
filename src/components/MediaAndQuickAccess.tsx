import React from 'react';
import { Camera } from 'lucide-react';
import { MEDIA_SPOTLIGHT_NAMES } from '../data/defaultData';
import type { ServiceCategory } from '../types/portfolio';
import { MediaLogoMark } from './BrandSVGs';
import { Reveal } from './ScrollReveal';

interface MediaAndQuickAccessProps {
  mediaLogos: (string | null)[];
  editMode: boolean;
  onReplaceMediaLogo: (index: number) => void;
  onQuickAccess?: (action: { sectionId: string; tab?: ServiceCategory; openAssistant?: boolean }) => void;
}

export function MediaAndQuickAccess({
  mediaLogos,
  editMode,
  onReplaceMediaLogo,
}: MediaAndQuickAccessProps) {
  const loopedItems = [
    ...MEDIA_SPOTLIGHT_NAMES.map((name, idx) => ({ name, idx, copy: 0 })),
    ...MEDIA_SPOTLIGHT_NAMES.map((name, idx) => ({ name, idx, copy: 1 })),
  ];

  return (
    <section aria-label="Media Spotlight" className="w-full overflow-hidden">
      {/* Clean Lotus Cream Media Spotlight */}
      <div className="w-full py-12 sm:py-16 bg-[#FDF9F5]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#6C5D58] uppercase">
              Media Spotlight
            </p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-[40px] font-bold tracking-tight">
              <span className="text-[#6A1B29]">Featured</span>{' '}
              <span className="text-[#A66E2E]">On</span>
            </h2>
          </Reveal>
        </div>

        {/* Single-Row Animated Infinite Logo Ribbon */}
        <Reveal delay={0.1}>
          <div className="mt-9 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="animate-featured-marquee items-center py-2">
              {loopedItems.map(({ name, idx, copy }) => {
                const imgSrc = mediaLogos[idx] ?? null;
                const isBannerShow = idx === 2;
                return (
                  <div
                    key={`${name}-${copy}`}
                    aria-hidden={copy === 1 ? true : undefined}
                    className="pr-4 sm:pr-5 shrink-0"
                  >
                    <div className="relative group w-[190px] sm:w-[220px] h-[106px] sm:h-[116px] rounded-[20px] bg-white border border-[#E8DACC] shadow-[0_10px_28px_rgba(36,24,22,0.06)] flex items-center justify-center overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(166,110,46,0.14)] hover:border-[#A66E2E]/45">
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={name}
                          referrerPolicy="no-referrer"
                          className={
                            isBannerShow
                              ? 'w-full h-full object-cover object-center'
                              : 'max-h-[72px] max-w-[76%] object-contain mx-auto p-2.5'
                          }
                        />
                      ) : (
                        <div className="px-4">
                          <MediaLogoMark index={idx} customSrc={null} name={name} />
                        </div>
                      )}

                      {editMode && copy === 0 && (
                        <button
                          type="button"
                          onClick={() => onReplaceMediaLogo(idx)}
                          className="absolute inset-0 rounded-[20px] bg-[#241816]/65 text-white flex flex-col items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity text-xs font-semibold cursor-pointer"
                        >
                          <Camera className="w-4 h-4" />
                          <span>Upload Logo {idx + 1}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
