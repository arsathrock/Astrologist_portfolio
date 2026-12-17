import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { buildWhatsAppConsultUrl } from '../data/defaultData';
import type { ServiceCategory, SiteProfile } from '../types/portfolio';
import { DefaultBrandLogo } from './BrandSVGs';

interface NavbarProps {
  profile: SiteProfile;
  brandLogo: string | null;
  onConsultNow?: () => void;
  onNavigateService: (sectionId: string, serviceTab?: ServiceCategory) => void;
}

const NAV_LINKS: Array<{
  label: string;
  target: string;
  tab?: ServiceCategory;
}> = [
  { label: 'Home', target: 'home' },
  { label: 'About', target: 'about' },
  { label: 'Services', target: 'services', tab: 'All Services' },
  { label: 'Recognition', target: 'awards' },
  { label: 'Timeline', target: 'timeline' },
  { label: 'Reviews', target: 'reviews' },
];

export function Navbar({
  profile,
  brandLogo,
  onConsultNow,
  onNavigateService,
}: NavbarProps) {
  const [activeNav, setActiveNav] = useState('Home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const whatsappUrl = buildWhatsAppConsultUrl(
    profile.phone,
    'Horoscope Consultation'
  );

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (
    e: React.MouseEvent,
    link: (typeof NAV_LINKS)[number]
  ) => {
    e.preventDefault();
    setActiveNav(link.label);
    setMobileMenuOpen(false);
    onNavigateService(link.target, link.tab);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#FDF9F5]/96 backdrop-blur-md border-b border-[#E8DACC] shadow-[0_1px_12px_rgba(36,24,22,0.05)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-8">
          {/* Left: Brand Lockup */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, NAV_LINKS[0])}
            className="flex items-center gap-3 shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6A1B29] rounded-lg"
          >
            {brandLogo ? (
              <img
                src={brandLogo}
                alt={`${profile.brandName} logo`}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover object-[50%_18%] border-2 border-[#A66E2E]/75 shadow-sm shrink-0 bg-[#241816]"
              />
            ) : (
              <DefaultBrandLogo className="w-11 h-11" />
            )}
            <div className="flex flex-col leading-tight">
              <span className="text-[17px] sm:text-[18px] font-extrabold tracking-tight text-[#6A1B29] whitespace-nowrap group-hover:text-[#4E121D] transition-colors">
                {profile.brandName}
              </span>
              <span className="text-[11px] font-medium text-[#A66E2E] tracking-wide whitespace-nowrap">
                {profile.subtitle}
              </span>
            </div>
          </a>

          {/* Center: Clean Horizontal Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-[14.5px] font-medium text-[#241816]"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeNav === link.label;
              return (
                <a
                  key={link.label}
                  href={`#${link.target}`}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#6A1B29] font-semibold'
                      : 'text-[#241816]/85 hover:text-[#6A1B29]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#A66E2E] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Single Primary Action + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#6A1B29] hover:bg-[#4E121D] text-white text-[13.5px] font-bold shadow-[0_4px_14px_rgba(106,27,41,0.25)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Consult Now
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DEC4A4] text-[#241816] hover:bg-[#F4ECE2] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Side Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 bg-[#241816]/55 backdrop-blur-xs"
            />

            {/* Right Slide-Over Panel */}
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 w-[290px] max-w-[85vw] bg-[#FDF9F5] border-l border-[#E8DACC] shadow-2xl flex flex-col justify-between"
            >
              <div>
                {/* Drawer Header */}
                <div className="h-[76px] px-4 border-b border-[#E8DACC] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {brandLogo ? (
                      <img
                        src={brandLogo}
                        alt={profile.brandName}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover object-[50%_18%] border border-[#A66E2E]/75 shrink-0 bg-[#241816]"
                      />
                    ) : (
                      <DefaultBrandLogo className="w-9 h-9 shrink-0" />
                    )}
                    <div className="min-w-0 leading-tight">
                      <p className="text-[14.5px] font-extrabold text-[#6A1B29] truncate">
                        {profile.brandName}
                      </p>
                      <p className="text-[10.5px] font-medium text-[#A66E2E] truncate">
                        {profile.subtitle}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-9 h-9 rounded-full border border-[#DEC4A4] text-[#241816] hover:bg-[#F4ECE2] flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Vertical Navigation Links */}
                <nav aria-label="Mobile Primary Navigation" className="p-4 flex flex-col gap-1.5">
                  {NAV_LINKS.map((link) => {
                    const isActive = activeNav === link.label;
                    return (
                      <a
                        key={link.label}
                        href={`#${link.target}`}
                        onClick={(e) => handleLinkClick(e, link)}
                        className={`px-4 py-3 rounded-xl text-[15px] transition-colors flex items-center justify-between ${
                          isActive
                            ? 'bg-[#F4ECE2] text-[#6A1B29] font-semibold border border-[#DEC4A4]/80'
                            : 'text-[#241816] font-medium hover:bg-[#F4ECE2]/70'
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#A66E2E]" />
                        )}
                      </a>
                    );
                  })}
                </nav>
              </div>

              {/* Drawer Bottom CTA */}
              <div className="p-5 border-t border-[#E8DACC] bg-[#F4ECE2]/45 space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center py-3 rounded-full bg-[#6A1B29] hover:bg-[#4E121D] text-white text-sm font-bold shadow-[0_6px_18px_rgba(106,27,41,0.25)] transition-colors cursor-pointer"
                >
                  Consult Now
                </a>
                <p className="text-center text-[11px] text-[#6C5D58] truncate">
                  {profile.city}
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
