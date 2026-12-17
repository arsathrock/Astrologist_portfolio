import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Check,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { CELEBRITY_MOMENTS } from '../data/defaultData';
import type { SiteProfile } from '../types/portfolio';
import { Reveal } from './ScrollReveal';

interface UserReview {
  id: string;
  name: string;
  city?: string;
  topic?: string;
  rating: number;
  opinion: string;
  createdAt: string;
}

const REVIEWS_STORAGE_KEY = 'astro_portfolio_user_reviews_v1';

const RATING_LABELS: Record<number, string> = {
  1: 'Needs Improvement',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Exceptional',
};

const AVATAR_TONES = ['#6A1B29', '#A66E2E', '#241816', '#8C4E27', '#D97706'];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

interface ReviewsAndCelebritiesProps {
  profile: SiteProfile;
  celebrityPhotos: string[];
  editMode: boolean;
  onReplaceCelebrityPhoto: (index: number) => void;
  onBookNow: () => void;
}

export function MediaGallerySection({
  profile,
  celebrityPhotos,
  editMode,
  onReplaceCelebrityPhoto,
}: Omit<ReviewsAndCelebritiesProps, 'onBookNow'>) {
  const totalSlides = CELEBRITY_MOMENTS.length;
  const loopedMoments = [...CELEBRITY_MOMENTS, ...CELEBRITY_MOMENTS];

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [instantReset, setInstantReset] = useState(false);
  const [cardStride, setCardStride] = useState(305);
  const firstCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateStride = () => {
      if (firstCardRef.current) {
        setCardStride(firstCardRef.current.offsetWidth + 20);
      }
    };
    updateStride();
    window.addEventListener('resize', updateStride);
    return () => window.removeEventListener('resize', updateStride);
  }, []);

  useEffect(() => {
    if (lightboxIdx !== null) return;
    const timer = window.setInterval(() => {
      setInstantReset(false);
      setSlideIndex((prev) => prev + 1);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [lightboxIdx]);

  useEffect(() => {
    if (slideIndex < totalSlides) return;
    const resetTimer = window.setTimeout(() => {
      setInstantReset(true);
      setSlideIndex(0);
    }, 760);
    return () => window.clearTimeout(resetTimer);
  }, [slideIndex, totalSlides]);

  const stepCelebritySlider = (direction: 'left' | 'right') => {
    setInstantReset(false);
    if (direction === 'right') {
      setSlideIndex((prev) => (prev >= totalSlides ? 1 : prev + 1));
    } else {
      setSlideIndex((prev) => (prev <= 0 ? totalSlides - 1 : prev - 1));
    }
  };

  const activeDotIndex = slideIndex % totalSlides;

  return (
    <div className="w-full bg-[#FDF9F5]">
      <section
        id="collaborations"
        aria-label="Media Gallery — Television, Temple Events and Public Programs"
        className="w-full py-14 sm:py-20"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-[700px] mx-auto">
            <p className="text-[11.5px] font-bold tracking-[0.2em] text-[#A66E2E] uppercase">
              Media Gallery
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-[40px] font-bold tracking-tight">
              <span className="text-[#241816]">Television, Temple</span>{' '}
              <span className="text-[#6A1B29]">&amp; Public Highlights</span>
            </h2>
            <p className="mt-2.5 text-[15.5px] sm:text-[16.5px] leading-relaxed text-[#6C5D58]">
              Moments from {profile.brandName}&apos;s television appearances, Temple Kumbabishekam
              programs, spiritual events, senior astrologer conclaves, and YouTube interviews.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative mt-10">
              <button
                type="button"
                onClick={() => stepCelebritySlider('left')}
                aria-label="Previous media gallery slide"
                className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white hover:bg-[#F4ECE2] text-[#241816] shadow-[0_6px_20px_rgba(36,24,22,0.16)] border border-[#E8DACC] items-center justify-center transition-transform hover:scale-105 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => stepCelebritySlider('right')}
                aria-label="Next media gallery slide"
                className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white hover:bg-[#F4ECE2] text-[#241816] shadow-[0_6px_20px_rgba(36,24,22,0.16)] border border-[#E8DACC] items-center justify-center transition-transform hover:scale-105 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="overflow-hidden px-1 sm:px-6 pb-4">
                <motion.div
                  className="flex gap-5 will-change-transform"
                  animate={{ x: -slideIndex * cardStride }}
                  transition={
                    instantReset
                      ? { duration: 0 }
                      : { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
                  }
                >
                  {loopedMoments.map((moment, loopIdx) => {
                    const originalIdx = loopIdx % totalSlides;
                    const imgSrc = celebrityPhotos[originalIdx] ?? celebrityPhotos[0];
                    return (
                      <div
                        key={`${moment.id}-${loopIdx}`}
                        ref={loopIdx === 0 ? firstCardRef : undefined}
                        className="relative group shrink-0 w-[290px] sm:w-[325px] lg:w-[345px] aspect-[4/3] rounded-[18px] overflow-hidden bg-[#241816] shadow-[0_12px_28px_rgba(36,24,22,0.12)]"
                      >
                        <button
                          type="button"
                          onClick={() => setLightboxIdx(originalIdx)}
                          className="w-full h-full text-left cursor-pointer block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6A1B29]"
                        >
                          <img
                            src={imgSrc}
                            alt={`${moment.caption} — ${moment.event}`}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full ${
                              moment.fit === 'contain'
                                ? 'object-contain bg-[#241816]'
                                : `object-cover ${moment.cropPosition ?? 'object-top'}`
                            } group-hover:scale-105 transition-transform duration-500`}
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1A100E]/90 via-[#1A100E]/40 to-transparent"
                          />
                          <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                            <p className="font-serif text-[16px] font-bold leading-snug">
                              {moment.caption}
                            </p>
                            <p className="mt-0.5 text-[12px] text-[#F4ECE2]/85">
                              {moment.event} · {moment.year}
                            </p>
                          </div>
                        </button>

                        {editMode && (
                          <button
                            type="button"
                            onClick={() => onReplaceCelebrityPhoto(originalIdx)}
                            className="absolute top-3 right-3 z-20 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#6A1B29] hover:bg-[#4E121D] text-white text-[11px] font-semibold shadow-md cursor-pointer"
                          >
                            <Camera className="w-3 h-3" />
                            Slot {originalIdx + 1}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </motion.div>
              </div>

              <div className="mt-3 flex items-center justify-center gap-2">
                {CELEBRITY_MOMENTS.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setInstantReset(false);
                      setSlideIndex(idx);
                    }}
                    aria-label={`Jump to slide ${idx + 1}: ${m.caption}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeDotIndex
                        ? 'w-7 bg-[#6A1B29]'
                        : 'w-2 bg-[#DEC4A4] hover:bg-[#A66E2E]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Event photo preview"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-[780px] w-full bg-[#241816] rounded-2xl overflow-hidden border border-[#A66E2E]/30 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="bg-black flex items-center justify-center max-h-[70vh]">
              <img
                src={celebrityPhotos[lightboxIdx] ?? celebrityPhotos[0]}
                alt={CELEBRITY_MOMENTS[lightboxIdx].caption}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
            <div className="p-5 text-white flex items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-xl font-bold">
                  {CELEBRITY_MOMENTS[lightboxIdx].caption}
                </h3>
                <p className="text-sm text-white/75">
                  {CELEBRITY_MOMENTS[lightboxIdx].event} · {CELEBRITY_MOMENTS[lightboxIdx].year}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + CELEBRITY_MOMENTS.length) % CELEBRITY_MOMENTS.length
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
                    setLightboxIdx((lightboxIdx + 1) % CELEBRITY_MOMENTS.length)
                  }
                  aria-label="Next photo"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function UserReviewsSection({ profile }: { profile: SiteProfile }) {
  const [reviews, setReviews] = useState<UserReview[]>(() => {
    try {
      const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [opinion, setOpinion] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviews]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanOpinion = opinion.trim();

    if (!cleanOpinion) {
      setFormError('Please write a short note about your experience.');
      return;
    }
    if (!cleanName) {
      setFormError('Please add your name.');
      return;
    }

    const newReview: UserReview = {
      id: `rev-${Date.now()}`,
      name: cleanName,
      rating,
      opinion: cleanOpinion,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    setReviews((prev) => [newReview, ...prev]);
    setName('');
    setRating(5);
    setOpinion('');
    setFormError('');
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 3200);
  };

  const handleDeleteReview = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
  };

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : null;

  return (
    <div className="w-full bg-[#FDF9F5]">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="h-[1px] bg-[#E8DACC]" />
      </div>

      <section
        id="reviews"
        aria-label="User Opinions and Reviews"
        className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22"
      >
        <Reveal className="text-center max-w-[560px] mx-auto">
          <p className="text-[11px] font-bold tracking-[0.24em] text-[#A66E2E] uppercase">
            Client Impressions
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-[40px] font-bold tracking-tight text-[#241816]">
            Share Your <span className="text-[#6A1B29]">Review</span>
          </h2>
          <p className="mt-2 text-[14.5px] text-[#6C5D58] leading-relaxed">
            A quick note on your consultation or experience with {profile.brandName}.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-9">
          <form
            onSubmit={handleSubmitReview}
            className="rounded-[26px] bg-white border border-[#E8DACC] shadow-[0_18px_50px_rgba(36,24,22,0.06)] overflow-hidden transition-shadow focus-within:shadow-[0_22px_60px_rgba(106,27,41,0.09)] focus-within:border-[#DEC4A4]"
          >
            <div className="px-6 sm:px-8 pt-6 pb-3 flex flex-wrap items-center justify-between gap-3">
              <div
                className="flex items-center gap-1"
                onMouseLeave={() => setHoverRating(0)}
                aria-label="Select star rating"
              >
                {[1, 2, 3, 4, 5].map((starValue) => {
                  const active = starValue <= (hoverRating || rating);
                  return (
                    <button
                      key={starValue}
                      type="button"
                      onMouseEnter={() => setHoverRating(starValue)}
                      onClick={() => setRating(starValue)}
                      aria-label={`Rate ${starValue} out of 5 stars`}
                      className="p-1 cursor-pointer transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-[#A66E2E] rounded"
                    >
                      <Star
                        className={`w-5 h-5 transition-colors ${
                          active
                            ? 'fill-[#D97706] text-[#D97706]'
                            : 'text-[#E8DACC]'
                        }`}
                      />
                    </button>
                  );
                })}
                <span className="ml-2.5 text-[12.5px] font-semibold text-[#A66E2E]">
                  {RATING_LABELS[hoverRating || rating]}
                </span>
              </div>

              {submittedNotice && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <Check className="w-3.5 h-3.5" />
                  Published
                </span>
              )}
            </div>

            <div className="px-6 sm:px-8 pb-4">
              <label htmlFor="review-opinion" className="sr-only">
                Your opinion or review
              </label>
              <textarea
                id="review-opinion"
                rows={3}
                maxLength={400}
                placeholder="Write your opinion or experience here..."
                value={opinion}
                onChange={(e) => {
                  setOpinion(e.target.value);
                  if (formError) setFormError('');
                }}
                className="w-full resize-none bg-transparent text-[15.5px] sm:text-[16px] leading-relaxed text-[#241816] placeholder:text-[#A3938B] focus:outline-none"
              />
              {formError && (
                <p className="mt-1 text-xs font-medium text-[#6A1B29]">{formError}</p>
              )}
            </div>

            <div className="px-6 sm:px-8 py-4 bg-[#F4ECE2]/75 border-t border-[#E8DACC] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="flex-1 flex items-center gap-2.5">
                <label htmlFor="review-name" className="sr-only">
                  Your Name
                </label>
                <input
                  id="review-name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (formError) setFormError('');
                  }}
                  className="w-full bg-transparent text-[14.5px] font-medium text-[#241816] placeholder:text-[#8E7D75] focus:outline-none py-1.5"
                />
              </div>

              <button
                type="submit"
                className="px-7 py-2.5 rounded-full bg-[#6A1B29] hover:bg-[#4E121D] text-white text-[13.5px] font-semibold tracking-wide transition-colors cursor-pointer shrink-0"
              >
                Post Review
              </button>
            </div>
          </form>
        </Reveal>

        {reviews.length === 0 ? (
          <Reveal delay={0.14} className="mt-10 text-center">
            <p className="text-[13.5px] italic font-serif text-[#6C5D58]">
              No reviews yet — be the first to leave your thoughts above.
            </p>
          </Reveal>
        ) : (
          <Reveal delay={0.12} className="mt-11">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E8DACC]">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-0.5">
                  <Star className="w-4 h-4 fill-[#D97706] text-[#D97706]" />
                </div>
                <span className="font-serif text-[18px] font-bold text-[#241816] tabular-nums">
                  {avgRating}
                </span>
                <span className="text-[13px] text-[#6C5D58]">
                  · {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
                </span>
              </div>
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#A66E2E]">
                Recent
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {reviews.map((review, index) => (
                <article
                  key={review.id}
                  className="group relative rounded-[20px] bg-white/95 border border-[#E8DACC] p-6 shadow-[0_8px_24px_rgba(36,24,22,0.04)] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < review.rating
                                ? 'fill-[#D97706] text-[#D97706]'
                                : 'text-[#E8DACC]'
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteReview(review.id)}
                        aria-label={`Remove review by ${review.name}`}
                        className="opacity-0 group-hover:opacity-100 focus:opacity-100 p-1 rounded-full text-[#A3938B] hover:text-[#6A1B29] transition-all cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="mt-4 text-[14.5px] leading-[1.7] text-[#241816]">
                      &ldquo;{review.opinion}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#F4ECE2] flex items-center gap-3">
                    <span
                      className="w-8 h-8 rounded-full text-white text-[11px] font-bold flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: AVATAR_TONES[index % AVATAR_TONES.length],
                      }}
                    >
                      {getInitials(review.name)}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-bold text-[#241816] truncate">
                        {review.name}
                      </p>
                      <p className="text-[11.5px] text-[#6C5D58]">
                        {review.createdAt}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        )}
      </section>
    </div>
  );
}

export function ReviewsAndCelebrities(props: ReviewsAndCelebritiesProps) {
  return (
    <>
      <MediaGallerySection
        profile={props.profile}
        celebrityPhotos={props.celebrityPhotos}
        editMode={props.editMode}
        onReplaceCelebrityPhoto={props.onReplaceCelebrityPhoto}
      />
      <UserReviewsSection profile={props.profile} />
    </>
  );
}
