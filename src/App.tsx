/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutTimelineSection } from './components/AboutTimelineSection';
import {
  MediaRecognitionSection,
  SignatureOfferingsSection,
} from './components/AwardsAndBooks';
import { HeroBanner } from './components/HeroBanner';
import { LifeTimelineSection } from './components/LifeTimelineSection';
import { MediaAndQuickAccess } from './components/MediaAndQuickAccess';
import {
  AreasOfExpertiseSection,
  ConsultAndServicesSection,
} from './components/MetricsAndServices';
import { Navbar } from './components/Navbar';
import {
  FaqSection,
  SiteFooter,
  YouTubeDiscussionsSection,
} from './components/PodcastsAndFaq';
import {
  MediaGallerySection,
  UserReviewsSection,
} from './components/ReviewsAndCelebrities';
import { ScrollProgressBar } from './components/ScrollReveal';
import { StickyConversionBar } from './components/StickyConversionBar';
import { DEFAULT_ASSETS, DEFAULT_PROFILE } from './data/defaultData';
import type { ServiceCategory } from './types/portfolio';

export default function App() {
  const profile = DEFAULT_PROFILE;
  const assets = DEFAULT_ASSETS;

  const [activeServiceTab, setActiveServiceTab] =
    useState<ServiceCategory>('All Services');

  const handleNavigateService = (sectionId: string, tab?: ServiceCategory) => {
    if (tab) {
      setActiveServiceTab(tab);
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const noop = () => {};

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#FDF9F5] text-[#241816]">
        {/* Section 1: Sticky Top Navigation Bar */}
        <Navbar
          profile={profile}
          brandLogo={assets.brand_logo}
          onNavigateService={handleNavigateService}
        />
        <ScrollProgressBar />

        <main>
          {/* Section 2: Full-Bleed Cosmic Hero Banner */}
          <HeroBanner
            profile={profile}
            heroPortrait={assets.hero_cutout_portrait}
            editMode={false}
            onReplaceHeroPhoto={noop}
            onBookNow={noop}
          />

          {/* Section 3: Media Spotlight & Quick-Access Icon Strip */}
          <MediaAndQuickAccess
            mediaLogos={assets.media_logos}
            editMode={false}
            onReplaceMediaLogo={noop}
            onQuickAccess={({ sectionId, tab }) => {
              handleNavigateService(sectionId, tab);
            }}
          />

          {/* Section 4: About The Astrologer */}
          <AboutTimelineSection
            profile={profile}
            mandalaPortrait={assets.about_mandala_portrait}
            editMode={false}
            onReplaceMandalaPortrait={noop}
          />

          {/* Areas of Expertise */}
          <AreasOfExpertiseSection />

          {/* Online Media & Television — Television & YouTube Discussions */}
          <YouTubeDiscussionsSection
            fallbackPortrait={assets.about_mandala_portrait}
          />

          {/* Media, Social Service & Spiritual Recognition */}
          <MediaRecognitionSection />

          {/* Chronological Life, Music, Social Service & Spiritual Timeline */}
          <LifeTimelineSection profile={profile} />

          {/* Auto-Gliding Media Gallery Carousel */}
          <MediaGallerySection
            profile={profile}
            celebrityPhotos={assets.celebrity_gallery}
            editMode={false}
            onReplaceCelebrityPhoto={noop}
          />

          {/* FAQ Accordion */}
          <FaqSection />

          {/* Why People Consult Sirumugai Sreepathi + Our Services */}
          <ConsultAndServicesSection
            profile={profile}
            activeCategory={activeServiceTab}
            onSelectCategory={setActiveServiceTab}
          />

          {/* User Reviews */}
          <UserReviewsSection profile={profile} />

          {/* Sirumugai Sreepathi Signature Offerings */}
          <SignatureOfferingsSection
            profile={profile}
            bookCovers={assets.book_covers}
            authorPortrait={assets.about_mandala_portrait}
            editMode={false}
            onReplaceBookCover={noop}
            onOrderBook={noop}
          />

          {/* Site Footer */}
          <SiteFooter
            profile={profile}
            brandLogo={assets.brand_logo}
            onNavigateService={handleNavigateService}
          />
        </main>

        {/* Persistent Conversion Footer Bar */}
        <StickyConversionBar profile={profile} />
      </div>
    </MotionConfig>
  );
}
