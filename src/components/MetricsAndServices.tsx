import React from 'react';
import {
  Briefcase,
  Check,
  Compass,
  Flame,
  Heart,
  MessageSquare,
  ScrollText,
  Shield,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  AREAS_OF_EXPERTISE,
  SERVICES,
  WHY_CONSULT_REASONS,
  buildWhatsAppConsultUrl,
} from '../data/defaultData';
import type { ServiceCategory, ServiceItem, SiteProfile } from '../types/portfolio';
import { Reveal, StaggerGrid, StaggerItem } from './ScrollReveal';

interface MetricsAndServicesProps {
  profile: SiteProfile;
  activeCategory: ServiceCategory;
  onSelectCategory: (cat: ServiceCategory) => void;
  onBookService?: (service: ServiceItem) => void;
}

const CATEGORIES: ServiceCategory[] = [
  'All Services',
  'Horoscope & Life',
  'Gemstone',
  'Spiritual & Temple',
];

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const iconClass = 'w-6 h-6 text-[#A66E2E] stroke-[1.7]';
  switch (icon) {
    case 'chat':
      return <MessageSquare className={iconClass} />;
    case 'briefcase':
      return <Briefcase className={iconClass} />;
    case 'scroll':
      return <ScrollText className={iconClass} />;
    case 'sparkles':
      return <Sparkles className={iconClass} />;
    case 'compass':
      return <Compass className={iconClass} />;
    case 'flame':
      return <Flame className={iconClass} />;
    case 'heart':
      return <Heart className={iconClass} />;
    case 'sun':
      return <Sun className={iconClass} />;
    case 'shield':
      return <Shield className={iconClass} />;
  }
}

export function AreasOfExpertiseSection() {
  return (
    <div className="w-full bg-[#FDF9F5]">
      <section
        id="expertise"
        aria-label="Areas of Expertise"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-14"
      >
        <Reveal className="text-center max-w-[700px] mx-auto">
          <p className="text-[11.5px] font-bold tracking-[0.22em] text-[#A66E2E] uppercase">
            Core Specializations
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-[42px] font-bold tracking-tight leading-tight">
            <span className="text-[#241816]">Areas of</span>{' '}
            <span className="text-[#6A1B29]">Expertise</span>
          </h2>
        </Reveal>

        <StaggerGrid
          staggerDelay={0.07}
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {AREAS_OF_EXPERTISE.map((area, idx) => (
            <StaggerItem
              key={area}
              className={idx === AREAS_OF_EXPERTISE.length - 1 ? 'sm:col-span-2 lg:col-span-2' : ''}
            >
              <div className="h-full rounded-2xl bg-white border border-[#E8DACC] px-5 py-4.5 shadow-[0_6px_20px_rgba(36,24,22,0.04)] flex items-center gap-3.5 hover:border-[#A66E2E]/65 transition-colors">
                <span className="w-9 h-9 rounded-full bg-[#F4ECE2] border border-[#DEC4A4] text-[#6A1B29] font-serif text-sm font-bold flex items-center justify-center shrink-0 tabular-nums">
                  0{idx + 1}
                </span>
                <span className="font-serif text-[17px] font-bold text-[#241816] leading-snug">
                  {area}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </div>
  );
}

export function ConsultAndServicesSection({
  profile,
  activeCategory,
  onSelectCategory,
}: MetricsAndServicesProps) {
  const filteredServices =
    activeCategory === 'All Services'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <div className="w-full bg-[#FDF9F5]">
      {/* Subtle Silk Hairline Divider */}
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="h-[1px] bg-[#E8DACC]" />
      </div>

      {/* Why People Consult Sirumugai Sreepathi */}
      <section
        id="why-consult"
        aria-label="Why People Consult Sirumugai Sreepathi"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-16"
      >
        <Reveal className="text-center max-w-[720px] mx-auto">
          <p className="text-[11.5px] font-bold tracking-[0.22em] text-[#A66E2E] uppercase">
            Trusted Guidance
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-[40px] font-bold tracking-tight leading-tight">
            <span className="text-[#241816]">Why People Consult</span>{' '}
            <span className="text-[#6A1B29]">{profile.brandName}</span>
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[#6C5D58]">
            Traditional Vedic wisdom paired with practical, solution-focused clarity for families
            and seekers across Tamil Nadu and worldwide.
          </p>
        </Reveal>

        <StaggerGrid
          staggerDelay={0.08}
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {WHY_CONSULT_REASONS.map((reason) => (
            <StaggerItem key={reason.title}>
              <div className="h-full rounded-2xl bg-white border border-[#E8DACC] p-6 shadow-[0_8px_24px_rgba(36,24,22,0.04)] hover:border-[#A66E2E]/60 transition-colors">
                <div className="w-9 h-9 rounded-full bg-[#6A1B29]/10 text-[#6A1B29] flex items-center justify-center mb-3.5">
                  <Check className="w-4.5 h-4.5 stroke-[2.5]" />
                </div>
                <h3 className="font-serif text-[19px] font-bold text-[#241816] leading-snug">
                  {reason.title}
                </h3>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Subtle Silk Hairline Divider */}
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="h-[1px] bg-[#E8DACC]" />
      </div>

      {/* Our Services */}
      <section id="services" className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <Reveal className="text-center max-w-[680px] mx-auto">
          <h2 className="font-serif text-3xl sm:text-[44px] font-bold tracking-tight">
            <span className="text-[#241816]">Our</span>{' '}
            <span className="text-[#6A1B29]">Services</span>
          </h2>
          <p className="mt-3 text-[16px] text-[#6C5D58] leading-relaxed">
            Nakshatra-based horoscope analysis, Navaratna gemstone recommendations, temple
            remedies, life guidance, and traditional lifetime horoscope writing
          </p>
        </Reveal>

        {/* Centered Pill Filter Tabs */}
        <Reveal delay={0.08}>
          <div
            role="tablist"
            aria-label="Service categories"
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            {CATEGORIES.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`px-6 py-2.5 rounded-full text-[14px] font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#6A1B29] text-white shadow-[0_8px_20px_rgba(106,27,41,0.28)]'
                      : 'bg-white text-[#241816] border border-[#E8DACC] hover:border-[#A66E2E] hover:text-[#6A1B29]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Service Cards Grid */}
        <StaggerGrid
          key={activeCategory}
          staggerDelay={0.09}
          className={`mt-12 grid grid-cols-1 gap-7 mx-auto ${
            filteredServices.length === 1
              ? 'max-w-[440px]'
              : filteredServices.length === 2
              ? 'md:grid-cols-2 max-w-[880px]'
              : 'md:grid-cols-2 lg:grid-cols-3 max-w-[1140px]'
          }`}
        >
          {filteredServices.map((service) => (
            <StaggerItem key={service.id}>
              <article className="h-full group bg-[#F4ECE2]/90 p-3 rounded-[20px] transition-transform duration-200 hover:-translate-y-1">
                <div className="h-full bg-[#FDF9F5] rounded-[14px] border border-[#DEC4A4] p-6 sm:p-7 flex flex-col justify-between relative">
                  <span className="absolute top-4 right-5 text-[12px] font-semibold text-[#A66E2E]">
                    {service.tag}
                  </span>

                  <div>
                    <div className="mx-auto mt-3 mb-6 w-14 h-14 rounded-full border border-[#DEC4A4] bg-white flex items-center justify-center group-hover:border-[#6A1B29] transition-colors">
                      <ServiceIcon icon={service.icon} />
                    </div>

                    <h3 className="font-sans text-[19px] font-bold text-[#6A1B29] leading-snug">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#6C5D58]">
                      {service.description}
                    </p>

                    {service.points && service.points.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-t border-[#E8DACC] pt-3.5">
                        {service.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-[13px] text-[#241816] leading-snug"
                          >
                            <Check className="w-3.5 h-3.5 text-[#D97706] mt-0.5 shrink-0 stroke-[2.5]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-4 flex items-center justify-between text-[12.5px] font-semibold text-[#6C5D58] pt-3 border-t border-[#E8DACC]">
                      <span>{service.durationOrFormat}</span>
                      <span className="text-[13px] font-bold text-[#A66E2E]">
                        {service.price}
                      </span>
                    </div>
                  </div>

                  <a
                    href={buildWhatsAppConsultUrl(profile.phone, service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 block w-full text-center py-3 px-4 rounded-lg border border-[#6A1B29] text-[#6A1B29] font-semibold text-[14.5px] bg-transparent hover:bg-[#6A1B29] hover:text-white transition-colors cursor-pointer"
                  >
                    Book Consultation
                  </a>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </div>
  );
}

export function MetricsAndServices(props: MetricsAndServicesProps) {
  return (
    <>
      <AreasOfExpertiseSection />
      <ConsultAndServicesSection {...props} />
    </>
  );
}
