import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Camera,
  ChevronLeft,
  ChevronRight,
  Clock,
  HeartHandshake,
  Leaf,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { AWARDS, BOOKS, RECOGNITION_GALLERY_PHOTOS } from '../data/defaultData';
import type {
  BookItem,
  RecognitionPhotoItem,
  SiteProfile,
} from '../types/portfolio';
import { Reveal, StaggerGrid, StaggerItem } from './ScrollReveal';

interface AwardsAndBooksProps {
  profile: SiteProfile;
  awardPhoto: string;
  bookCovers: (string | null)[];
  authorPortrait: string;
  editMode: boolean;
  onReplaceAwardPhoto: () => void;
  onReplaceBookCover: (index: number) => void;
  onOrderBook: (book: BookItem) => void;
}

type GalleryFilter = 'All' | RecognitionPhotoItem['category'];

const GALLERY_FILTERS: GalleryFilter[] = [
  'All',
  'Social Service',
  'Television & Media',
  'Spiritual & Temple',
  'Music & Judging',
  'Records & Honours',
];

function Book3DJacket({
  book,
  customCover,
  authorPortrait,
  authorName,
}: {
  book: BookItem;
  customCover: string | null;
  authorPortrait: string;
  authorName: string;
}) {
  if (customCover) {
    return (
      <div className="relative h-[290px] flex items-center justify-center p-5">
        <img
          src={customCover}
          alt={book.title}
          referrerPolicy="no-referrer"
          className="h-[245px] w-[178px] object-cover rounded-r-md rounded-l-xs shadow-[14px_18px_36px_rgba(0,0,0,0.65)] border border-white/15"
        />
      </div>
    );
  }

  const themeBg =
    book.coverTheme === 'purple-gold'
      ? 'linear-gradient(160deg, #6A1B29 0%, #3E0F18 55%, #241816 100%)'
      : book.coverTheme === 'royal-blue'
      ? 'linear-gradient(160deg, #4B2B1B 0%, #2E1A12 55%, #1D120E 100%)'
      : 'linear-gradient(160deg, #331C18 0%, #241816 55%, #4A2B15 100%)';

  const spineBg =
    book.coverTheme === 'purple-gold'
      ? '#350B13'
      : book.coverTheme === 'royal-blue'
      ? '#24140D'
      : '#1A110E';

  return (
    <div className="relative h-[295px] flex items-center justify-center p-5">
      <div
        className="relative flex shadow-[16px_22px_38px_rgba(0,0,0,0.72)] transition-transform duration-300 group-hover:-translate-y-1.5"
        style={{ transform: 'perspective(900px) rotateY(-12deg)' }}
      >
        {/* Spine */}
        <div
          className="w-[20px] h-[242px] rounded-l-[4px] flex items-center justify-center border-r border-white/15"
          style={{ backgroundColor: spineBg }}
        >
          <span
            className="text-[7px] font-bold tracking-[0.22em] text-[#D9AE73]/90 uppercase whitespace-nowrap"
            style={{ writingMode: 'vertical-rl' }}
          >
            {book.coverTitleTop}
          </span>
        </div>

        {/* Front Cover */}
        <div
          className="relative w-[172px] h-[242px] rounded-r-[5px] overflow-hidden border border-[#D9AE73]/25 flex flex-col justify-between p-3 text-center"
          style={{ background: themeBg }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 54%, #D9AE73 0%, transparent 62%)',
            }}
          />

          <div className="relative z-10 pt-1">
            <p className="text-[15px] font-black tracking-wide text-[#E5C391] leading-tight">
              {book.coverTitleTop}
            </p>
            <p className="mt-0.5 text-[10px] font-extrabold tracking-wider text-white/95 leading-snug">
              {book.coverTitleMain}
            </p>
          </div>

          <div className="relative z-10 mx-auto my-1.5 w-[92px] h-[92px] rounded-full p-[2.5px] bg-gradient-to-b from-[#E5C391] to-[#A66E2E] shadow-lg">
            <img
              src={authorPortrait}
              alt={authorName}
              referrerPolicy="no-referrer"
              className="w-full h-full rounded-full object-cover object-top bg-white"
            />
          </div>

          <div className="relative z-10 -mx-3 -mb-3 py-2 px-2 bg-gradient-to-r from-[#C89248] via-[#E5C391] to-[#A66E2E]">
            <p className="text-[10.5px] font-extrabold text-[#241816] truncate">
              {book.coverHindiSub ? book.coverHindiSub : authorName}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MediaRecognitionSection() {
  const [activeAwardIdx, setActiveAwardIdx] = useState(0);
  const [isAwardPaused, setIsAwardPaused] = useState(false);
  const [activeGalleryFilter, setActiveGalleryFilter] =
    useState<GalleryFilter>('All');
  const [lightboxPhoto, setLightboxPhoto] = useState<{
    src: string;
    title: string;
    category: string;
    caption: string;
  } | null>(null);
  const [lightboxGalleryIdx, setLightboxGalleryIdx] = useState<number | null>(
    null
  );

  useEffect(() => {
    if (isAwardPaused || lightboxPhoto !== null || lightboxGalleryIdx !== null)
      return;
    const timer = window.setInterval(() => {
      setActiveAwardIdx((prev) => (prev + 1) % AWARDS.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isAwardPaused, activeAwardIdx, lightboxPhoto, lightboxGalleryIdx]);

  const currentAward = AWARDS[activeAwardIdx];
  const isSocialAward = currentAward.id === 'rec-social-tree';

  const filteredGallery =
    activeGalleryFilter === 'All'
      ? RECOGNITION_GALLERY_PHOTOS
      : RECOGNITION_GALLERY_PHOTOS.filter(
          (p) => p.category === activeGalleryFilter
        );

  const openGalleryLightbox = (idx: number) => {
    setLightboxPhoto(null);
    setLightboxGalleryIdx(idx);
  };

  const activeLightboxItem =
    lightboxGalleryIdx !== null
      ? filteredGallery[lightboxGalleryIdx] ?? null
      : lightboxPhoto;

  return (
    <div className="w-full">
      {/* Section 8: Media, Social Service & Spiritual Recognition Showcase */}
      <section
        id="awards"
        aria-label="Media, Social Service and Spiritual Recognition"
        onMouseEnter={() => setIsAwardPaused(true)}
        onMouseLeave={() => setIsAwardPaused(false)}
        className="w-full bg-[#3A1019] text-white py-16 sm:py-22 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-[1200px] mx-auto overflow-hidden">
          <Reveal className="text-center max-w-[760px] mx-auto">
            <p className="text-[11.5px] font-bold tracking-[0.24em] text-[#D9AE73] uppercase">
              Media, Social Service &amp; Sacred Heritage
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-[44px] font-bold text-[#FDF9F5] tracking-tight">
              Media &amp; Spiritual Recognition
            </h2>
            <p className="mt-3 text-[15px] text-[#E8DACC] leading-relaxed">
              Television acclaim across Zee Tamil, Kalaignar TV, and Sun TV, international world
              records, 100+ Temple Kumbabishekams, and dedicated green social service.
            </p>
          </Reveal>

          {/* 2-Column Auto-Advancing Feature Spotlight (5 seconds) */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Framed Real Photograph with Secondary Inset (natural aspect ratio, zero cropping) */}
            <Reveal direction="left" className="lg:col-span-5 flex justify-center">
              <div className="relative w-fit max-w-full mx-auto">
                <div className="relative bg-[#FDF9F5] p-2.5 sm:p-3 rounded-[20px] shadow-[0_24px_54px_rgba(18,8,10,0.55)] border border-[#D9AE73]/30">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxPhoto({
                        src: currentAward.image,
                        title: `${currentAward.titleGold} ${currentAward.titleWhite}`,
                        category: currentAward.year,
                        caption: currentAward.presenter,
                      })
                    }
                    aria-label={`View full image: ${currentAward.imageAlt}`}
                    className={`block rounded-[12px] overflow-hidden cursor-pointer ${
                      currentAward.imageFit === 'contain'
                        ? 'bg-white'
                        : 'bg-[#241816]'
                    }`}
                  >
                    <img
                      key={currentAward.image}
                      src={currentAward.image}
                      alt={currentAward.imageAlt}
                      referrerPolicy="no-referrer"
                      className={`block max-h-[380px] sm:max-h-[430px] w-auto max-w-full mx-auto transition-all duration-500 ${
                        currentAward.imageFit === 'contain'
                          ? 'object-contain p-5 max-w-[340px]'
                          : 'object-contain'
                      }`}
                    />
                  </button>
                </div>

                {currentAward.secondaryImage && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxPhoto({
                        src: currentAward.secondaryImage!,
                        title: `${currentAward.titleGold} ${currentAward.titleWhite}`,
                        category: currentAward.year,
                        caption: currentAward.secondaryAlt ?? currentAward.presenter,
                      })
                    }
                    aria-label={`View related photo: ${currentAward.secondaryAlt}`}
                    className="hidden sm:block absolute -bottom-4 -right-4 w-[140px] h-[96px] rounded-[14px] overflow-hidden bg-[#FDF9F5] p-1.5 shadow-[0_14px_30px_rgba(0,0,0,0.5)] border border-[#D9AE73]/45 hover:scale-105 transition-transform cursor-pointer"
                  >
                    <img
                      src={currentAward.secondaryImage}
                      alt={currentAward.secondaryAlt ?? currentAward.titleGold}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full rounded-[9px] object-contain ${
                        currentAward.imageFit === 'contain'
                          ? 'bg-white p-1'
                          : 'bg-[#241816]'
                      }`}
                    />
                  </button>
                )}
              </div>
            </Reveal>

            {/* Right: Narrative & Two Glass Cards */}
            <Reveal direction="right" delay={0.1} className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span
                  className={`w-7 h-[1px] ${
                    isSocialAward ? 'bg-emerald-400' : 'bg-[#D9AE73]'
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`text-[11.5px] font-bold tracking-[0.2em] uppercase ${
                    isSocialAward ? 'text-emerald-300' : 'text-[#D9AE73]'
                  }`}
                >
                  {currentAward.eyebrow} · {currentAward.year}
                </span>
              </div>

              <h3 className="mt-3 font-serif text-3xl sm:text-[38px] font-bold leading-tight">
                <span
                  className={isSocialAward ? 'text-emerald-300' : 'text-[#E5C391]'}
                >
                  {currentAward.titleGold}
                </span>{' '}
                <span className="text-[#FDF9F5]">{currentAward.titleWhite}</span>
              </h3>

              <p
                className={`mt-3 font-serif italic text-[17.5px] text-[#F4ECE2] pl-3.5 border-l-2 ${
                  isSocialAward ? 'border-emerald-400' : 'border-[#D9AE73]'
                }`}
              >
                {currentAward.presenter}
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#241816]/45 border border-[#D9AE73]/25 p-5 backdrop-blur-xs">
                  {isSocialAward ? (
                    <Leaf className="w-5 h-5 text-emerald-400 mb-3" />
                  ) : (
                    <Sparkles className="w-5 h-5 text-[#D9AE73] mb-3" />
                  )}
                  <p className="text-[14.5px] leading-[1.68] text-[#F4ECE2]">
                    {currentAward.cardOne}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#241816]/45 border border-[#D9AE73]/25 p-5 backdrop-blur-xs">
                  {isSocialAward ? (
                    <HeartHandshake className="w-5 h-5 text-emerald-400 mb-3" />
                  ) : (
                    <Trophy className="w-5 h-5 text-[#D9AE73] mb-3" />
                  )}
                  <p className="text-[14.5px] leading-[1.68] text-[#F4ECE2]">
                    {currentAward.cardTwo}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {AWARDS.map((award, idx) => {
                    const isActive = idx === activeAwardIdx;
                    return (
                      <button
                        key={award.id}
                        type="button"
                        onClick={() => setActiveAwardIdx(idx)}
                        aria-label={`View recognition ${idx + 1}: ${award.titleGold} ${award.titleWhite}`}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          isActive
                            ? 'w-8 bg-[#D9AE73]'
                            : 'w-2 bg-white/30 hover:bg-white/60'
                        }`}
                      />
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveAwardIdx(
                        (activeAwardIdx - 1 + AWARDS.length) % AWARDS.length
                      )
                    }
                    aria-label="Previous recognition slide"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveAwardIdx((activeAwardIdx + 1) % AWARDS.length)
                    }
                    aria-label="Next recognition slide"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Complete Real-Photo Recognition & Spiritual Archive Grid */}
          <Reveal delay={0.14}>
            <div className="mt-14 pt-12 border-t border-[#D9AE73]/20">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
                <div>
                  <h3 className="font-serif text-2xl sm:text-[30px] font-bold text-[#FDF9F5]">
                    Television, Temple, Music &amp; Social Service Moments
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {GALLERY_FILTERS.map((cat) => {
                    const active = activeGalleryFilter === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          setActiveGalleryFilter(cat);
                          setLightboxGalleryIdx(null);
                        }}
                        className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
                          active
                            ? cat === 'Social Service'
                              ? 'bg-emerald-500 text-[#051B14]'
                              : 'bg-[#D9AE73] text-[#241816]'
                            : 'bg-[#241816]/45 text-[#F4ECE2]/85 hover:bg-[#241816]/75 border border-[#D9AE73]/20'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
                {filteredGallery.map((photo, idx) => {
                  const isSocial = photo.category === 'Social Service';
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => openGalleryLightbox(idx)}
                      className={`group relative rounded-2xl overflow-hidden text-left border transition-all cursor-pointer flex flex-col bg-[#241816] ${
                        isSocial
                          ? 'border-emerald-400/40 hover:border-emerald-300'
                          : 'border-[#D9AE73]/20 hover:border-[#D9AE73]/75'
                      }`}
                    >
                      <div
                        className={`relative aspect-[4/3] w-full overflow-hidden ${
                          photo.fit === 'contain' ? 'bg-white' : 'bg-[#1D1311]'
                        }`}
                      >
                        <img
                          src={photo.src}
                          alt={photo.title}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                            photo.fit === 'contain'
                              ? 'object-contain p-3'
                              : photo.fit === 'contain-dark'
                              ? 'object-contain'
                              : `object-cover ${photo.objectPosition ?? 'object-top'}`
                          }`}
                        />
                      </div>
                      <div className="p-3 flex-1 flex flex-col justify-between">
                        <span
                          className={`text-[10px] font-bold tracking-[0.14em] uppercase ${
                            isSocial ? 'text-emerald-300' : 'text-[#D9AE73]'
                          }`}
                        >
                          {photo.category}
                        </span>
                        <p className="mt-1 text-[12.5px] font-semibold text-[#FDF9F5] leading-snug line-clamp-2">
                          {photo.title}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Lightbox Modal for Recognition & Social Service Photos */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Recognition photo preview"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => {
            setLightboxPhoto(null);
            setLightboxGalleryIdx(null);
          }}
        >
          <div
            className="relative max-w-[760px] w-full bg-[#241816] rounded-2xl overflow-hidden border border-[#A66E2E]/35 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                setLightboxPhoto(null);
                setLightboxGalleryIdx(null);
              }}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="bg-black flex items-center justify-center max-h-[70vh]">
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-full object-contain"
              />
            </div>

            <div className="p-5 text-white flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#D9AE73]">
                  {activeLightboxItem.category}
                </p>
                <h3 className="mt-1 font-serif text-lg sm:text-xl font-bold">
                  {activeLightboxItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#F4ECE2]/80">
                  {activeLightboxItem.caption}
                </p>
              </div>

              {lightboxGalleryIdx !== null && filteredGallery.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxGalleryIdx(
                        (lightboxGalleryIdx - 1 + filteredGallery.length) %
                          filteredGallery.length
                      )
                    }
                    aria-label="Previous photo"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxGalleryIdx(
                        (lightboxGalleryIdx + 1) % filteredGallery.length
                      )
                    }
                    aria-label="Next photo"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function SignatureOfferingsSection({
  profile,
  bookCovers,
  authorPortrait,
  editMode,
  onReplaceBookCover,
  onOrderBook,
}: {
  profile: SiteProfile;
  bookCovers: (string | null)[];
  authorPortrait: string;
  editMode: boolean;
  onReplaceBookCover: (index: number) => void;
  onOrderBook: (book: BookItem) => void;
}) {
  const allComingSoon = BOOKS.every((b) => Boolean(b.comingSoon));

  return (
    <section
      id="books"
      aria-label="Sirumugai Sreepathi Signature Offerings"
      className="w-full relative"
    >
      <div
        className={`pt-16 sm:pt-20 pb-36 px-4 sm:px-6 lg:px-8 text-center transition-all ${
          allComingSoon ? 'grayscale-[65%]' : ''
        }`}
        style={{
          background:
            'linear-gradient(180deg, #4B131E 0%, #340C14 68%, #241816 100%)',
        }}
      >
        <Reveal className="max-w-[780px] mx-auto">
          <h2 className="font-sans text-3xl sm:text-[42px] font-extrabold tracking-wide uppercase leading-tight">
            <span className="text-[#E5C391]">{profile.brandName}</span>{' '}
            <span className="text-[#FDF9F5]">Signature Offerings</span>
          </h2>
          <p className="mt-4 text-[15px] sm:text-[16px] leading-relaxed text-[#E8DACC]">
            Upcoming publications and traditional editions—including Complete Lifetime Horoscope
            registers, Navaratna gemstone guides, and temple Pariharam compendiums—are launching soon.
          </p>
        </Reveal>
      </div>

      <div className="bg-[#FDF9F5] pb-16 sm:pb-22 px-4 sm:px-6 lg:px-8">
        <div className="relative max-w-[1160px] mx-auto -mt-28">
          <StaggerGrid
            staggerDelay={0.12}
            className={`grid grid-cols-1 md:grid-cols-3 gap-7 transition-all ${
              allComingSoon
                ? 'grayscale-[88%] opacity-75 pointer-events-none select-none'
                : ''
            }`}
          >
            {BOOKS.map((book, idx) => (
              <StaggerItem key={book.id}>
                <article
                  className={`h-full group rounded-[20px] overflow-hidden bg-white border border-[#E8DACC] shadow-[0_14px_38px_rgba(36,24,22,0.1)] flex flex-col justify-between ${
                    !allComingSoon && book.comingSoon ? 'grayscale-[85%] opacity-80' : ''
                  }`}
                >
                  <div
                    className="relative"
                    style={{
                      background:
                        book.coverTheme === 'purple-gold'
                          ? 'radial-gradient(circle at 50% 45%, #6A1B29 0%, #2B0B12 100%)'
                          : book.coverTheme === 'royal-blue'
                          ? 'radial-gradient(circle at 50% 45%, #5A351E 0%, #241816 100%)'
                          : 'radial-gradient(circle at 50% 45%, #4A281A 0%, #1C120F 100%)',
                    }}
                  >
                    <Book3DJacket
                      book={book}
                      customCover={bookCovers[idx] ?? null}
                      authorPortrait={authorPortrait}
                      authorName={profile.brandName}
                    />

                    {!allComingSoon && book.comingSoon && (
                      <span className="absolute top-3.5 left-3.5 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#241816]/85 backdrop-blur-xs border border-[#D9AE73]/55 text-[#E5C391] text-[10.5px] font-bold tracking-[0.14em] uppercase shadow-md">
                        <Clock className="w-3 h-3 text-[#D9AE73]" />
                        <span>Coming Soon</span>
                      </span>
                    )}

                    {editMode && (
                      <button
                        type="button"
                        onClick={() => onReplaceBookCover(idx)}
                        className="absolute top-3 right-3 z-20 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#6A1B29] hover:bg-[#4E121D] text-white text-[11px] font-semibold shadow-md cursor-pointer"
                      >
                        <Camera className="w-3 h-3" />
                        Cover {idx + 1}
                      </button>
                    )}

                    <div
                      className="h-[3px] w-full"
                      style={{ backgroundColor: book.accentColor }}
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between bg-white">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold tracking-[0.14em] uppercase">
                        <span style={{ color: book.accentColor }}>
                          {book.eyebrow}
                        </span>
                        <span className="text-[#6C5D58]">{book.language}</span>
                      </div>

                      <h3 className="mt-2 font-sans text-[19px] font-bold text-[#241816] leading-snug">
                        {book.title}
                      </h3>

                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#6C5D58]">
                        {book.synopsis}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#F4ECE2] flex items-center justify-between gap-3">
                      <div>
                        <span className="block text-[11px] text-[#6C5D58]">
                          {book.comingSoon ? 'Availability' : 'Format'}
                        </span>
                        <span className="text-[15.5px] font-extrabold text-[#241816]">
                          {book.comingSoon ? 'Launching Soon' : book.mrp}
                        </span>
                      </div>

                      {book.comingSoon ? (
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F4ECE2] border border-[#DEC4A4] text-[#6A1B29] text-[12.5px] font-bold whitespace-nowrap">
                          <Clock className="w-3.5 h-3.5 text-[#A66E2E]" />
                          <span>Coming Soon</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onOrderBook(book)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#6A1B29] hover:bg-[#4E121D] text-white text-[12.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Enquire Now</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {allComingSoon && (
            <div className="absolute inset-0 z-30 flex items-center justify-center p-4 pointer-events-none">
              <div className="rounded-2xl bg-[#241816]/92 backdrop-blur-md border border-[#D9AE73]/65 shadow-[0_24px_60px_rgba(0,0,0,0.42)] px-8 sm:px-12 py-6 sm:py-7 text-center max-w-[440px]">
                <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] uppercase text-[#D9AE73]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Upcoming Editions</span>
                </div>
                <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Coming Soon
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#E8DACC]/90 leading-relaxed">
                  Traditional Horoscope Registers, Navaratna &amp; Pariharam Editions launching soon.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function AwardsAndBooks(props: AwardsAndBooksProps) {
  return (
    <>
      <MediaRecognitionSection />
      <SignatureOfferingsSection
        profile={props.profile}
        bookCovers={props.bookCovers}
        authorPortrait={props.authorPortrait}
        editMode={props.editMode}
        onReplaceBookCover={props.onReplaceBookCover}
        onOrderBook={props.onOrderBook}
      />
    </>
  );
}
