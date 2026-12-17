import React, { useEffect, useState } from 'react';
import { ExternalLink, Mail, MapPin, Minus, Phone, Play, Plus, X } from 'lucide-react';
import { DEFAULT_PROFILE, FAQS, PODCASTS, buildWhatsAppConsultUrl } from '../data/defaultData';
import type { PodcastItem, ServiceCategory, SiteProfile } from '../types/portfolio';
import { DefaultBrandLogo } from './BrandSVGs';
import { Reveal, StaggerGrid, StaggerItem } from './ScrollReveal';

interface PodcastsAndFaqProps {
  profile: SiteProfile;
  brandLogo: string | null;
  podcastThumbnails: (string | null)[];
  fallbackPortrait: string;
  editMode: boolean;
  onReplacePodcastThumb: (index: number) => void;
  onBookNow: () => void;
  onNavigateService: (sectionId: string, tab?: ServiceCategory) => void;
  hideFooter?: boolean;
}

function YouTubeThumbnailCard({
  episode,
  fallbackPortrait,
}: {
  episode: PodcastItem;
  fallbackPortrait: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const ytThumb = episode.youtubeId
    ? `https://i.ytimg.com/vi/${episode.youtubeId}/hqdefault.jpg`
    : null;

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-[#121624]">
      <img
        src={!imgFailed && ytThumb ? ytThumb : fallbackPortrait}
        alt={episode.title}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
      />
    </div>
  );
}

export function YouTubeDiscussionsSection({
  fallbackPortrait,
}: {
  fallbackPortrait: string;
  onBookNow?: () => void;
}) {
  const [activeEpisode, setActiveEpisode] = useState<PodcastItem | null>(null);
  const [resolvedTitles, setResolvedTitles] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;
    PODCASTS.forEach((ep) => {
      if (!ep.youtubeId) return;
      const watchUrl = `https://www.youtube.com/watch?v=${ep.youtubeId}`;
      fetch(
        `https://www.youtube.com/oembed?url=${encodeURIComponent(watchUrl)}&format=json`
      )
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!cancelled && data && typeof data.title === 'string' && data.title.trim()) {
            setResolvedTitles((prev) => ({ ...prev, [ep.id]: data.title.trim() }));
          }
        })
        .catch(() => {
          // Keep clean fallback title silently
        });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="w-full bg-[#FDF9F5]">
      <section
        id="podcasts"
        aria-label="Television and YouTube Discussions"
        className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pb-22"
      >
        <Reveal className="text-center max-w-[700px] mx-auto">
          <h2 className="font-serif text-3xl sm:text-[42px] font-bold tracking-tight">
            <span className="text-[#241816]">Television &amp;</span>{' '}
            <span className="text-[#6A1B29]">YouTube</span>{' '}
            <span className="text-[#241816]">Discussions</span>
          </h2>
        </Reveal>

        <StaggerGrid
          staggerDelay={0.09}
          className="mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {PODCASTS.map((episode) => {
            const displayTitle = resolvedTitles[episode.id] ?? episode.title;
            return (
              <StaggerItem key={episode.id}>
                <article className="h-full group rounded-[20px] bg-white border border-[#E8DACC] shadow-[0_12px_30px_rgba(36,24,22,0.06)] overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(106,27,41,0.1)] hover:border-[#DEC4A4]">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setActiveEpisode(episode)}
                      aria-label={`Play ${displayTitle}`}
                      className="w-full text-left block relative cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6A1B29]"
                    >
                      <YouTubeThumbnailCard
                        episode={episode}
                        fallbackPortrait={fallbackPortrait}
                      />
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="w-12 h-12 rounded-full bg-[#6A1B29]/92 group-hover:bg-[#D97706] text-white shadow-lg flex items-center justify-center group-hover:scale-110 transition-all">
                          <Play className="w-5 h-5 fill-white ml-0.5" />
                        </span>
                      </span>
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#241816]/80 text-[#F4ECE2] text-[10.5px] font-bold tracking-wide uppercase">
                        {episode.isShort ? 'Shorts' : 'YouTube'}
                      </span>
                    </button>
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-sans text-[15.5px] font-bold text-[#241816] group-hover:text-[#6A1B29] transition-colors leading-snug line-clamp-2">
                        {displayTitle}
                      </h3>
                      <p className="mt-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#A66E2E] uppercase">
                        {episode.category}
                      </p>
                    </div>

                    {episode.youtubeUrl && (
                      <div className="mt-4 pt-3 border-t border-[#F4ECE2] flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveEpisode(episode)}
                          className="text-[12.5px] font-bold text-[#6A1B29] hover:text-[#4E121D] cursor-pointer"
                        >
                          Watch Here
                        </button>
                        <a
                          href={episode.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#6C5D58] hover:text-[#241816]"
                        >
                          <span>YouTube</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </section>

      {activeEpisode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={resolvedTitles[activeEpisode.id] ?? activeEpisode.title}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveEpisode(null)}
        >
          <div
            className="relative max-w-[740px] w-full rounded-2xl bg-[#FDF9F5] overflow-hidden shadow-2xl border border-[#E8DACC]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveEpisode(null)}
              aria-label="Close video player"
              className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/70 hover:bg-black/90 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-full aspect-video bg-black">
              {activeEpisode.youtubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${activeEpisode.youtubeId}?autoplay=1&rel=0`}
                  title={resolvedTitles[activeEpisode.id] ?? activeEpisode.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <YouTubeThumbnailCard
                  episode={activeEpisode}
                  fallbackPortrait={fallbackPortrait}
                />
              )}
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#A66E2E] uppercase">
                {activeEpisode.category}
              </p>
              <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-bold text-[#241816]">
                {resolvedTitles[activeEpisode.id] ?? activeEpisode.title}
              </h3>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                {activeEpisode.youtubeUrl ? (
                  <a
                    href={activeEpisode.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#DEC4A4] text-sm font-semibold text-[#241816] hover:bg-[#F4ECE2]"
                  >
                    <span>Open on YouTube</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span />
                )}

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveEpisode(null)}
                    className="px-4 py-2 rounded-full border border-[#DEC4A4] text-sm font-semibold text-[#6C5D58] hover:bg-[#F4ECE2] cursor-pointer"
                  >
                    Close
                  </button>
                  <a
                    href={buildWhatsAppConsultUrl(
                      DEFAULT_PROFILE.phone,
                      'Horoscope Consultation'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setActiveEpisode(null)}
                    className="px-5 py-2.5 rounded-full bg-[#6A1B29] hover:bg-[#4E121D] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Book Consultation
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function FaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  return (
    <div className="w-full bg-[#FDF9F5]">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="h-[1px] bg-[#E8DACC]" />
      </div>

      <section
        id="faq"
        aria-label="Frequently Asked Questions"
        className="max-w-[860px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22"
      >
        <Reveal>
          <h2 className="text-center font-serif text-3xl sm:text-[44px] font-bold text-[#6A1B29] tracking-tight">
            Frequently Asked Questions
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 divide-y divide-[#E8DACC] border-t border-b border-[#E8DACC]">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <span className="font-serif text-[18px] sm:text-[20px] font-bold text-[#241816] group-hover:text-[#6A1B29] transition-colors leading-snug">
                      {faq.question}
                    </span>
                    <span className="w-8 h-8 rounded-full flex items-center justify-center text-[#A66E2E] shrink-0 group-hover:bg-[#A66E2E]/10 transition-colors">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-3 pr-10 text-[15px] leading-[1.72] text-[#6C5D58]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export function PodcastsAndFaq({
  profile,
  brandLogo,
  fallbackPortrait,
  onBookNow,
  onNavigateService,
  hideFooter = false,
}: PodcastsAndFaqProps) {
  return (
    <>
      <YouTubeDiscussionsSection
        fallbackPortrait={fallbackPortrait}
        onBookNow={onBookNow}
      />
      <FaqSection />
      {!hideFooter && (
        <SiteFooter
          profile={profile}
          brandLogo={brandLogo}
          onNavigateService={onNavigateService}
        />
      )}
    </>
  );
}

export function SiteFooter({
  profile,
  brandLogo,
  onNavigateService,
}: {
  profile: SiteProfile;
  brandLogo: string | null;
  onNavigateService: (sectionId: string, tab?: ServiceCategory) => void;
}) {
  return (
    <footer className="w-full bg-[#241816] text-[#F4ECE2] pt-14 pb-28 px-4 sm:px-6 lg:px-8 border-t border-[#A66E2E]/25">
      <div className="max-w-[1220px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
        {/* Brand Column */}
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            {brandLogo ? (
              <img
                src={brandLogo}
                alt={profile.brandName}
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-full object-cover object-[50%_18%] border-2 border-[#D9AE73]/65 shadow-sm shrink-0 bg-[#241816]"
              />
            ) : (
              <DefaultBrandLogo className="w-10 h-10" />
            )}
            <div>
              <p className="font-serif text-lg font-bold text-white leading-tight">
                {profile.brandName}
              </p>
              <p className="text-xs text-[#D9AE73]">{profile.subtitle}</p>
            </div>
          </div>
          <p className="mt-4 text-[14px] leading-relaxed text-[#C9BBB2] max-w-md">
            Traditional Vedic astrology, Nakshatra-based guidance, Navaratna gemstone
            consultation, temple remedies, and traditional lifetime horoscope writing by{' '}
            {profile.brandName}.
          </p>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-3">
          <h3 className="font-sans text-xs font-bold tracking-[0.18em] uppercase text-[#D9AE73]">
            Offerings
          </h3>
          <ul className="mt-4 space-y-2.5 text-[14px] text-[#E8DACC]">
            <li>
              <button
                type="button"
                onClick={() => onNavigateService('services', 'Horoscope & Life')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Horoscope &amp; Life Guidance
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigateService('services', 'Gemstone')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Navaratna Gemstone Consultation
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigateService('services', 'Spiritual & Temple')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Temple Remedies &amp; Pariharam
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigateService('books')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Traditional Horoscope Book
              </button>
            </li>
          </ul>
        </div>

        {/* Consultation Desk Contact */}
        <div className="md:col-span-4">
          <h3 className="font-sans text-xs font-bold tracking-[0.18em] uppercase text-[#D9AE73]">
            Consultation Desk
          </h3>
          <ul className="mt-4 space-y-3 text-[14px] text-[#E8DACC]">
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#D97706] shrink-0" />
              <span className="tabular-nums">{profile.phone}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#D97706] shrink-0" />
              <span>desk@sirumugaisreepathi.in</span>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#D97706] shrink-0" />
              <span>{profile.city}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1220px] mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A89A90]">
        <p>
          © {new Date().getFullYear()} {profile.brandName}. All rights reserved.
        </p>
        <p>Nakshatra Astrology, Navaratna Gemstone &amp; Temple Remedy consultations for spiritual guidance.</p>
      </div>
    </footer>
  );
}
