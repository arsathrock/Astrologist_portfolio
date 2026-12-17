export type ServiceCategory =
  | 'All Services'
  | 'Horoscope & Life'
  | 'Gemstone'
  | 'Spiritual & Temple';

export interface SiteProfile {
  brandName: string;
  subtitle: string;
  platformName: string;
  bioIntro: string;
  bioExtended: string;
  phone: string;
  city: string;
}

export interface ClientAssets {
  brand_logo: string | null;
  hero_cutout_portrait: string;
  media_logos: (string | null)[];
  about_mandala_portrait: string;
  as_seen_on_logos: (string | null)[];
  celebrity_gallery: string[];
  award_photo: string;
  book_covers: (string | null)[];
  podcast_thumbnails: (string | null)[];
}

export interface MilestoneItem {
  year: string;
  title: string;
  summary: string;
  highlight: string;
  bullets?: string[];
}

export interface ServiceItem {
  id: string;
  category: Exclude<ServiceCategory, 'All Services'>;
  tag: string;
  icon: 'chat' | 'briefcase' | 'scroll' | 'sparkles' | 'compass' | 'flame' | 'heart' | 'sun' | 'shield';
  title: string;
  description: string;
  points?: string[];
  durationOrFormat: string;
  price: string;
}

export interface CelebrityMoment {
  id: string;
  caption: string;
  event: string;
  year: string;
  cropPosition?: string;
  fit?: 'cover' | 'contain';
}

export interface AwardItem {
  id: string;
  eyebrow: string;
  titleGold: string;
  titleWhite: string;
  presenter: string;
  cardOne: string;
  cardTwo: string;
  year: string;
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  secondaryImage?: string;
  secondaryAlt?: string;
  badgeText?: string;
}

export interface RecognitionPhotoItem {
  id: string;
  src: string;
  title: string;
  category:
    | 'Social Service'
    | 'Television & Media'
    | 'Spiritual & Temple'
    | 'Music & Judging'
    | 'Records & Honours';
  caption: string;
  fit?: 'cover' | 'contain' | 'contain-dark';
  objectPosition?: string;
  featured?: boolean;
}

export type TimelineCategory =
  | 'All'
  | 'Music & Teaching'
  | 'Media & Awards'
  | 'Social Service'
  | 'Spiritual & Enterprise';

export interface LifeTimelineItem {
  id: string;
  period: string;
  category: Exclude<TimelineCategory, 'All'>;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain' | 'contain-dark';
  objectPosition?: string;
  secondaryImage?: string;
  secondaryAlt?: string;
  accentLabel?: string;
}


export interface BookItem {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  language: 'English' | 'Hindi';
  synopsis: string;
  mrp: string;
  accentColor: string;
  coverTheme: 'purple-gold' | 'royal-blue' | 'obsidian-gold';
  coverTitleTop: string;
  coverTitleMain: string;
  coverHindiSub?: string;
  amazonUrl: string;
  comingSoon?: boolean;
}

export interface PodcastItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  headlineOverlay: string;
  subOverlay: string;
  theme: 'wealth' | 'diwali' | 'myths' | 'vastu' | 'career' | 'marriage';
  summary: string;
  youtubeId?: string;
  youtubeUrl?: string;
  isShort?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  date: string;
  rating: number;
  initials: string;
  avatarBg: string;
  excerpt: string;
  fullText: string;
}

export interface BookingRecord {
  id: string;
  serviceTitle: string;
  category: string;
  mode: string;
  date: string;
  timeSlot: string;
  clientName: string;
  phone: string;
  email: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  notes: string;
  createdAt: string;
}
