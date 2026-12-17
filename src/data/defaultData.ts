import type {
  AwardItem,
  BookItem,
  CelebrityMoment,
  ClientAssets,
  FaqItem,
  LifeTimelineItem,
  MilestoneItem,
  PodcastItem,
  RecognitionPhotoItem,
  SiteProfile,
  ServiceItem,
} from '../types/portfolio';

export const DEFAULT_PROFILE: SiteProfile = {
  brandName: 'Sirumugai Sreepathi',
  subtitle: 'Nakshatra & Navaratna Astrologer',
  platformName: 'Sirumugai Sreepathi',
  bioIntro:
    'Sirumugai Sreepathi is a renowned Tamil astrologer, Vedic purohit, accomplished flutist, and social reformer recognized for his expertise in Nakshatra Astrology and Navaratna gemstone consultation. Rooted in a traditional family lineage of astrology and priesthood, his practical guidance has earned widespread acclaim across Zee Tamil, Vijay TV, Sun TV, Kalaignar TV, and digital platforms.',
  bioExtended:
    'Beyond simplifying complex horoscopes, gemstones, and temple remedies, he has mentored 25,000+ music students across 15 years, officiated 100+ Temple Kumbabishekams, distributed 25,000+ tree saplings through Pasumai Thaambulam, and fed 27 people daily for 10 years via Amudha Surabhi Jeevakarunya.',
  phone: '+91 98290 45108',
  city: 'Sirumugai, Coimbatore, Tamil Nadu',
};

export function buildWhatsAppConsultUrl(
  phone: string,
  serviceTitle?: string
): string {
  const digits = phone.replace(/\D/g, '');
  const message = serviceTitle
    ? `Vanakkam! I would like to book ${serviceTitle} with ${DEFAULT_PROFILE.brandName}.`
    : `Vanakkam! I would like to consult ${DEFAULT_PROFILE.brandName}.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const HERO_ROLE_LINE =
  'Celebrity Astrologer | Nakshatra Astrologer | Navaratna Specialist | Spiritual Guide | Television Personality';

export const HERO_MISSION_TEXT =
  'Helping people through traditional Vedic astrology, Nakshatra-based guidance, Navaratna gemstone consultation, temple remedies, and practical spiritual solutions.';

export const HERO_SLIDE_IMAGES = [
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.59.13__1__9188fa28.jpeg',
    alt: 'Sirumugai Sreepathi — Remedies for Planetary Positions & Navaratna Gemstones',
    label: 'Remedies for Planetary Positions',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.59.13_b57ee1c0.jpeg',
    alt: 'Sirumugai Sreepathi — Remedies to Overcome Obstacles, Donations, Temples & Spiritual Guidance',
    label: 'Remedies to Overcome Obstacles',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.59.14_c153566a.jpeg',
    alt: 'Sirumugai Sreepathi — Horoscope Matching & Rasi Stones Guidance',
    label: 'Horoscope Matching & Rasi Stones',
  },
];

export const DEFAULT_ASSETS: ClientAssets = {
  brand_logo:
    '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.45.54_99652bc0.jpeg',
  hero_cutout_portrait:
    '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.59.14_c153566a.jpeg',
  media_logos: [
    '/assets/aistudio/image_f3e5ef4b.png',
    '/assets/aistudio/image_e714eeec.png',
    '/assets/aistudio/image_0b07322b.png',
    '/assets/aistudio/image_e6575970.png',
    '/assets/aistudio/image_4402e9f5.png',
    '/assets/aistudio/image_960d9865.png',
    '/assets/aistudio/image_c8c2f520.png',
    '/assets/aistudio/image_84b2797e.png',
  ],
  about_mandala_portrait:
    '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.34_89f10a80.jpeg',
  as_seen_on_logos: [null, null, null, null, null, null],
  celebrity_gallery: [
    '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.32_8429bfe2.jpeg',
    '/assets/aistudio/image_9dcfb057.png',
    '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.21__1__47218dc9.jpeg',
    '/assets/aistudio/image_5956806e.png',
    '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.42_2c20f47a.jpeg',
    '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.38__1__264027df.jpeg',
    '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.41_4abe83a9.jpeg',
    '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.27_5d8807f7.jpeg',
  ],
  award_photo:
    '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.32_8429bfe2.jpeg',
  book_covers: [null, null, null],
  podcast_thumbnails: [
    '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.32_8429bfe2.jpeg',
    '/assets/aistudio/image_9dcfb057.png',
    '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.26_0bffec33.jpeg',
  ],
};

export const MEDIA_SPOTLIGHT_NAMES = [
  'Zee Tamil',
  'Star Vijay',
  'Sa Re Ga Ma Pa Seniors',
  'Sun TV',
  'Kalaignar TV',
  'YouTube',
  'Facebook',
  'Instagram',
];

export const AS_SEEN_ON_NAMES = [
  'Zee Tamil',
  'Vijay TV',
  'Sun TV',
  'Kalaignar TV',
  'YouTube',
  'Local TV',
];

export const MILESTONES: MilestoneItem[] = [
  {
    year: 'Heritage',
    title: 'Traditional Astrology & Vedic Lineage',
    summary:
      'Born into a traditional family of Astrology (Jothidam) and Priesthood (Purohitam), Sirumugai Sreepathi specialized in Nakshatra astrology, Navaratna gemstone consultation, and sacred temple rituals.',
    highlight: '100+ Temple Kumbabishekams · 500+ Grihapraveshams · Navaratna Specialist',
    bullets: [
      'Traditional family lineage in Jothidam & Purohitam',
      'Specialized in Nakshatra astrology & Navaratna gemstones',
      'Officiated 100+ Kumbabishekams & 500+ Grihapraveshams',
      'Practical spiritual & temple Pariharam guidance',
    ],
  },
  {
    year: 'Music',
    title: '15 Years Mentoring 25,000+ Music Students',
    summary:
      'A state-awarded flutist who trained at Music College (2006–2009), performed before the Prime Minister of India in New Delhi (2016), mentored the 2017 Sun Singer Title winner, and judged 200+ stages.',
    highlight: '25,000+ Students · Delhi World Music Day · 200+ Judging Stages',
    bullets: [
      '2016 World Music Day flute performance in New Delhi',
      '2017 Sun TV Sun Singer Title Winner mentor',
      '5 consecutive years State 1st Place students (2015–2019)',
      'Zee Tamil Sa Re Ga Ma Pa Grand Jury & Kalai Thiruvizha Judge',
    ],
  },
  {
    year: 'Media',
    title: 'Trending Jothidar & Television Presence',
    summary:
      'Widely honored as "Navaratna Jothidar", "Nakshatra Jothidar", and "Trending Jothidar" across Zee Tamil, Kalaignar TV, Sun TV, Vijay TV, and prominent Tamil digital media platforms.',
    highlight: 'Zee Tamil · Kalaignar TV · Sun TV · Vijay TV · 2026 Political Analysis',
    bullets: [
      'Kalaignar TV "Trending Jothidar" Tamil New Year special',
      'Zee Tamil Tamizha Tamizha & Sa Re Ga Ma Pa Grand Jury',
      'Phoenix Book of World Records — Pride of Nation (2022)',
      'Widely followed 2026 Political Predictions & YouTube talks',
    ],
  },
  {
    year: 'Service',
    title: 'Pasumai Thaambulam, Annadhanam & Enterprise',
    summary:
      'Dedicated to green living and compassionate service—distributing 25,000+ tree saplings at weddings, serving daily meals for 10 years, and leading Soundarya Group of Companies.',
    highlight: '25,000+ Tree Saplings · 10 Years Daily Annadhanam · Soundarya Group',
    bullets: [
      'Pasumai Thaambulam: 25,000+ wedding tree saplings gifted',
      'Amudha Surabhi: Daily meals for 27 people for 10 years',
      'Isaiyum Naanum: Free medals & certificates for 5,000 students',
      'Leads Tirupathi A to Z & Tirupathi Foods Pvt. Ltd.',
    ],
  },
];

export const AREAS_OF_EXPERTISE = [
  'Nakshatra Astrology',
  'Navaratna Gemstone Consultation',
  'Horoscope Analysis',
  'Planetary Analysis',
  'Temple Remedies',
  'Spiritual Guidance',
  'Traditional Horoscope Writing',
];

export const WHY_CONSULT_REASONS = [
  {
    title: 'Accurate Nakshatra-based Analysis',
    description:
      'Precision birth star and planetary timing evaluation grounded in classical Tamil Vedic traditions.',
  },
  {
    title: 'Practical Astrological Guidance',
    description:
      'Complex horoscope charts explained in clear, easy-to-understand language for everyday life decisions.',
  },
  {
    title: 'Personalized Gemstone Recommendations',
    description:
      'Careful planetary strength assessment to identify the exact suitable Navaratna gemstone for your chart.',
  },
  {
    title: 'Temple-Oriented Spiritual Remedies',
    description:
      'Authentic temple recommendations, Pariharam guidance, and meaningful Dhaanam (charity) suggestions.',
  },
  {
    title: 'Traditional Horoscope Preparation',
    description:
      'Complete lifetime horoscope written traditionally in a dedicated large register/book for long-term reference.',
  },
  {
    title: 'Positive & Solution-Focused Consultation',
    description:
      'Calm, reassuring, and constructive guidance designed to bring clarity, peace, and steady forward progress.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'horoscope-consultation',
    category: 'Horoscope & Life',
    tag: '1-on-1 Session',
    icon: 'sun',
    title: 'Horoscope Consultation',
    description:
      'Comprehensive traditional Vedic chart evaluation tailored to your birth star, planetary periods, and family milestones.',
    points: [
      'Horoscope Reading',
      'Birth Chart Analysis',
      'Marriage Matching (Porutham)',
    ],
    durationOrFormat: 'Personal / Video Consultation',
    price: 'Consultation',
  },
  {
    id: 'life-guidance',
    category: 'Horoscope & Life',
    tag: 'Clarity & Solutions',
    icon: 'chat',
    title: 'Life Guidance',
    description:
      'Helping people understand planetary influences affecting progress and providing practical remedies for positive transformation.',
    points: [
      'Why success is delayed & why obstacles occur',
      'Why peace is missing despite progress',
      'How planetary influences affect life & practical remedies',
    ],
    durationOrFormat: 'Solution-Focused Session',
    price: 'Consultation',
  },
  {
    id: 'traditional-horoscope-writing',
    category: 'Horoscope & Life',
    tag: 'Traditional Book',
    icon: 'scroll',
    title: 'Traditional Horoscope Writing',
    description:
      'Preparation of a Complete Lifetime Horoscope written traditionally by hand in a dedicated large register/book.',
    points: [
      'Complete Lifetime Horoscope preparation',
      'Written traditionally in a large register/book',
      'Nakshatra, planetary cycles & lifetime reference',
    ],
    durationOrFormat: 'Large Traditional Register Book',
    price: 'Custom Order',
  },
  {
    id: 'gemstone-consultation',
    category: 'Gemstone',
    tag: 'Navaratna Specialist',
    icon: 'sparkles',
    title: 'Gemstone Consultation',
    description:
      'Specialized Navaratna and planetary gemstone evaluation by the widely recognized Navaratna Jothidar.',
    points: [
      'Suitable Gemstone Selection',
      'Navaratna Recommendation',
      'Planetary Strength Analysis',
    ],
    durationOrFormat: 'Navaratna & Planetary Audit',
    price: 'Consultation',
  },
  {
    id: 'spiritual-guidance',
    category: 'Spiritual & Temple',
    tag: 'Temple Remedies',
    icon: 'flame',
    title: 'Spiritual Guidance',
    description:
      'Devotional, temple-oriented remedies and positive spiritual practices aligned with your horoscope.',
    points: [
      'Temple Recommendation & Pariharam Guidance',
      'Charity (Dhaanam) Suggestions',
      'Practical Spiritual Solutions',
    ],
    durationOrFormat: 'Temple & Pariharam Roadmap',
    price: 'Consultation',
  },
];

export const CELEBRITY_MOMENTS: CelebrityMoment[] = [
  {
    id: 'gal-1',
    caption: 'Kalaignar TV — Trending Jothidar',
    event: 'Tamil New Year Special Broadcast',
    year: '2025',
    cropPosition: 'object-[55%_20%]',
  },
  {
    id: 'gal-2',
    caption: 'Zee Tamil — Tamizha Tamizha',
    event: 'Television Discussion Studio',
    year: 'Zee Tamil',
    cropPosition: 'object-[50%_22%]',
  },
  {
    id: 'gal-3',
    caption: 'Pasumai Thaambulam — Tree Initiative',
    event: 'Social Service · 25,000+ Saplings Gifted',
    year: 'Social Service',
    fit: 'contain',
  },
  {
    id: 'gal-4',
    caption: 'Temple Sanctum Pooja & Consecration',
    event: '100+ Temple Kumbabishekams',
    year: 'Spiritual Service',
    fit: 'contain',
  },
  {
    id: 'gal-5',
    caption: '24 Hours Individual Talent World',
    event: 'World Record Stage Recognition',
    year: 'World Record',
    fit: 'contain',
  },
  {
    id: 'gal-6',
    caption: 'Sacred Homam & Grihapravesham',
    event: '500+ Vedic Housewarming Ceremonies',
    year: 'Vedic Rituals',
    cropPosition: 'object-[42%_35%]',
  },
  {
    id: 'gal-7',
    caption: 'Classical Nadaswaram & Flute',
    event: 'Traditional Carnatic Heritage',
    year: 'Music',
    cropPosition: 'object-[50%_20%]',
  },
  {
    id: 'gal-8',
    caption: 'Annadhanam & Community Welfare',
    event: 'Lions Club of Sirumugai & Amudha Surabhi',
    year: 'Social Service',
    cropPosition: 'object-[35%_25%]',
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: 'rec-social-tree',
    eyebrow: 'SOCIAL SERVICE · PASUMAI THAAMBULAM & ANNADHANAM',
    titleGold: '25,000+ Tree Saplings',
    titleWhite: '& 10 Years Daily Annadhanam',
    presenter:
      'Transforming wedding return gifts into living forests and feeding 27 people every single day',
    cardOne:
      'Through the signature Pasumai Thaambulam green social service initiative, Sirumugai Sreepathi has distributed over 25,000 tree saplings at wedding ceremonies—turning auspicious celebrations into lasting environmental stewardship.',
    cardTwo:
      'Through Amudha Surabhi Jeevakarunya and Lions Club of Sirumugai, he has provided continuous daily Annadhanam meals to 27 people for 10 years, alongside free Isaiyum Naanum competitions for 5,000 students.',
    year: 'Social Service',
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.21__1__47218dc9.jpeg',
    imageAlt:
      'Sirumugai Sreepathi holding the green tree emblem for the Pasumai Thaambulam Social Service initiative',
    imageFit: 'cover',
    secondaryImage: '/assets/aistudio/image_6f174730.png',
    secondaryAlt:
      'Distributing live tree saplings during an evening wedding Pasumai Thaambulam event',
    badgeText: 'Green Social Service',
  },
  {
    id: 'rec-tv-trending',
    eyebrow: 'KALAIGNAR TV & ZEE TAMIL RECOGNITION',
    titleGold: 'Trending Jothidar &',
    titleWhite: 'Navaratna Specialist',
    presenter:
      'Celebrated across Kalaignar TV, Zee Tamil, Sun TV, Vijay TV & Tamil digital channels',
    cardOne:
      'Earned the title "Trending Jothidar" on Kalaignar TV for his acclaimed Chithirai 1 Tamil New Year astrological insights and 2026 political discussions.',
    cardTwo:
      'Popularly recognized as "Navaratna Jothidar" and "Nakshatra Jothidar" following detailed Zee Tamil explanations on planetary strength, Navaratna gemstones, and practical remedies.',
    year: 'Broadcast & Media',
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.32_8429bfe2.jpeg',
    imageAlt:
      'Sirumugai Sreepathi featured on Kalaignar TV Tamil New Year Trending Jothidar broadcast',
    imageFit: 'cover',
    secondaryImage: '/assets/aistudio/image_9dcfb057.png',
    secondaryAlt: 'Sirumugai Sreepathi on the Zee Tamil Tamizha Tamizha set',
    badgeText: 'Television Icon',
  },
  {
    id: 'rec-world-record',
    eyebrow: 'WORLD RECORDS & NATIONAL STAGE',
    titleGold: 'World Music Day (Delhi)',
    titleWhite: '& Phoenix World Record',
    presenter:
      'Performed flute before the Prime Minister of India & honored with Pride of Nation',
    cardOne:
      'Represented Tamil Nadu on World Music Day 2016 in New Delhi, performing the flute alongside global musicians before the Prime Minister of India.',
    cardTwo:
      'Honored in 2022 by the Phoenix Book of World Records with the "Pride of Nation" and "Favourite Music Director" awards (Kolangal Pattu), alongside International Indian Star Record recognition.',
    year: '2016 – 2022',
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.42_2c20f47a.jpeg',
    imageAlt:
      'Sirumugai Sreepathi addressing the audience on the 24 Hours Individual Talent World stage',
    imageFit: 'cover',
    secondaryImage: '/assets/aistudio/image_35da5248.png',
    secondaryAlt:
      'Playing silver flute on World Music Day 2016 in New Delhi alongside world musicians',
    badgeText: 'World Record Holder',
  },
  {
    id: 'rec-zee-jury',
    eyebrow: 'ZEE TAMIL GRAND JURY & SUN SINGER MENTOR',
    titleGold: 'Sa Re Ga Ma Pa Jury',
    titleWhite: '& 25,000+ Music Students',
    presenter:
      '15 years of music education across Coimbatore, Erode & Tiruppur districts',
    cardOne:
      'Served as Grand Jury on Zee Tamil Sa Re Ga Ma Pa (2020) and guided his student to win Top 1 and the prestigious Sun TV Sun Singer Title in 2017.',
    cardTwo:
      'Mentored 25,000+ students across premier institutions, winning State 1st Place for 5 consecutive years (2015–2019), Kalai Thiruvizha State 1st (2021), and judging 200+ stages in Villisai, Vocal & Flute.',
    year: '2011 – 2024',
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.26_0bffec33.jpeg',
    imageAlt:
      'Sirumugai Sreepathi serving on the Zee Tamil Sa Re Ga Ma Pa Grand Jury panel',
    imageFit: 'cover',
    secondaryImage:
      '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.30__2__fe3f5e27.jpeg',
    secondaryAlt:
      'Celebrating his Sun Singer 2017 title-winning student on Sun TV',
    badgeText: 'Grand Jury & Guru',
  },
  {
    id: 'rec-temple-spiritual',
    eyebrow: 'VEDIC LINEAGE & SACRED TEMPLE SERVICE',
    titleGold: '100+ Kumbabishekams',
    titleWhite: '& 500+ Grihapraveshams',
    presenter:
      'Traditional Jothidam & Purohitam lineage guiding families and sacred temples',
    cardOne:
      'Officiated over 100 Temple Kumbabishekams, 500+ sacred Grihapravesham housewarmings, and numerous traditional Vedic wedding ceremonies across Tamil Nadu.',
    cardTwo:
      'Guides devotees with authentic temple sanctum worship, Panchamukha Anjaneyar and Perumal seva, Pariharam remedies, and compassionate Dhaanam practices.',
    year: 'Spiritual Lineage',
    image: '/assets/aistudio/image_5956806e.png',
    imageAlt:
      'Sirumugai Sreepathi performing temple sanctum pooja beside richly garlanded Perumal deity',
    imageFit: 'cover',
    secondaryImage:
      '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.38__1__264027df.jpeg',
    secondaryAlt:
      'Conducting sacred Vedic Homam and Grihapravesham ceremony surrounded by devotees',
    badgeText: 'Vedic Purohit',
  },
  {
    id: 'rec-international-emblems',
    eyebrow: 'INTERNATIONAL ART, CULTURE & ENTERPRISE',
    titleGold: 'International Star Record',
    titleWhite: '& Soundarya Group',
    presenter:
      'Recognized by International Indian Art & Culture Saba and leading Tamil enterprises',
    cardOne:
      'Honored with official citations from the International Indian Star Record and International Indian Art and Culture Saba for preserving classical arts and devotional heritage.',
    cardTwo:
      'Simultaneously steers Soundarya Group of Companies—operating Tirupathi A to Z and Tirupathi Foods Pvt. Ltd. with service-driven integrity.',
    year: 'Honours & Leadership',
    image: '/assets/aistudio/image_36c041fb.png',
    imageAlt: 'International Indian Star Record official emblem',
    imageFit: 'contain',
    secondaryImage: '/assets/aistudio/image_fad3db1f.png',
    secondaryAlt: 'International Indian Art and Culture Saba official emblem',
    badgeText: 'Official Honours',
  },
];

export const RECOGNITION_GALLERY_PHOTOS: RecognitionPhotoItem[] = [
  {
    id: 'rg-tree-wedding',
    src: '/assets/aistudio/image_6f174730.png',
    title: 'Wedding Tree Sapling Distribution',
    category: 'Social Service',
    caption:
      'Handing out live green saplings as eco-friendly Pasumai Thaambulam return gifts during evening wedding celebrations.',
    objectPosition: 'object-[35%_25%]',
    featured: true,
  },
  {
    id: 'rg-lions-food',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.27_5d8807f7.jpeg',
    title: 'Annadhanam & Lions Club Sirumugai',
    category: 'Social Service',
    caption:
      'Community welfare and 10 continuous years of daily feeding (27 people/day) through Amudha Surabhi Jeevakarunya.',
    objectPosition: 'object-[35%_25%]',
    featured: true,
  },
  {
    id: 'rg-rural-outreach',
    src: '/assets/aistudio/image_4bd86f45.png',
    title: 'Community & Rural Outreach',
    category: 'Social Service',
    caption:
      'Connecting with rural communities and families across Coimbatore, Erode, and Tiruppur districts.',
    objectPosition: 'object-[50%_25%]',
  },
  {
    id: 'rg-tamizha',
    src: '/assets/aistudio/image_9dcfb057.png',
    title: 'Zee Tamil — Tamizha Tamizha',
    category: 'Television & Media',
    caption:
      'Featured guest appearance on Zee Tamil’s popular discussion platform Tamizha Tamizha.',
    objectPosition: 'object-[50%_22%]',
  },
  {
    id: 'rg-star-record',
    src: '/assets/aistudio/image_36c041fb.png',
    title: 'International Indian Star Record',
    category: 'Records & Honours',
    caption: 'Official recognition emblem from the International Indian Star Record.',
    fit: 'contain',
  },
  {
    id: 'rg-art-saba',
    src: '/assets/aistudio/image_fad3db1f.png',
    title: 'International Indian Art & Culture Saba',
    category: 'Records & Honours',
    caption: 'Official citation emblem from the International Indian Art and Culture Saba.',
    fit: 'contain',
  },
  {
    id: 'rg-lamp',
    src: '/assets/aistudio/image_98f47122.png',
    title: 'Ceremonial Kuthuvilakku Inauguration',
    category: 'Records & Honours',
    caption: 'Lighting the auspicious traditional brass lamp to inaugurate cultural & spiritual gatherings.',
    objectPosition: 'object-[40%_22%]',
  },
  {
    id: 'rg-delhi-flute',
    src: '/assets/aistudio/image_35da5248.png',
    title: '2016 World Music Day — New Delhi',
    category: 'Music & Judging',
    caption:
      'Performing the silver flute alongside global musicians in New Delhi before the Prime Minister of India.',
    objectPosition: 'object-[80%_25%]',
  },
  {
    id: 'rg-nadaswaram',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.41_4abe83a9.jpeg',
    title: 'Traditional Nadaswaram & Tavil',
    category: 'Music & Judging',
    caption: 'Performing auspicious Carnatic Nadaswaram accompanied by traditional Tavil.',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'rg-kalai-judge',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.41__1__6a612669.jpeg',
    title: 'Kalai Thiruvizha State Special Judge',
    category: 'Music & Judging',
    caption:
      'Serving as Special State-Level Judge (2022–2024) for Villisai, Vocal Music & Flute across 200+ stages.',
    objectPosition: 'object-[25%_42%]',
  },
  {
    id: 'rg-rehearsal',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.30_c72a5035.jpeg',
    title: 'Ensemble Training — 25,000+ Students',
    category: 'Music & Judging',
    caption: 'Mentoring students across Mridangam, Ghatam, Violin, Kanjira, Tabla, Flute & Vocal.',
    objectPosition: 'object-[50%_28%]',
  },
  {
    id: 'rg-classroom',
    src: '/assets/aistudio/image_7c01c37b.png',
    title: 'School Music Mentorship',
    category: 'Music & Judging',
    caption: '15 years mentoring young talent at premier schools across Coimbatore, Erode & Tiruppur.',
    objectPosition: 'object-[50%_25%]',
  },
  {
    id: 'rg-academy-group',
    src: '/assets/aistudio/image_b8099f0d.png',
    title: 'Music Academy & Isaiyum Naanum',
    category: 'Music & Judging',
    caption: 'Building a thriving community of young artists with the vision of an artist in every home.',
    objectPosition: 'object-[50%_25%]',
  },
  {
    id: 'rg-erode-travel',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.40_9d924880.jpeg',
    title: 'State Competition Tour — Erode Junction',
    category: 'Music & Judging',
    caption: 'Travelling with state-level winning students to competitions across Tamil Nadu.',
    fit: 'contain-dark',
  },
  {
    id: 'rg-deeparadhana',
    src: '/assets/aistudio/image_11f0a1d7.png',
    title: 'Sacred Deeparadhana Seva',
    category: 'Spiritual & Temple',
    caption: 'Offering sacred lamp aarti inside the temple sanctum during festive alankaram.',
    fit: 'contain-dark',
  },
  {
    id: 'rg-homam',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.38__1__264027df.jpeg',
    title: 'Vedic Homam & Grihapravesham',
    category: 'Spiritual & Temple',
    caption: 'Leading one of 500+ auspicious Grihapraveshams and sacred Vedic fire ceremonies.',
    objectPosition: 'object-[42%_35%]',
  },
  {
    id: 'rg-devotional-hall',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.36__1__efea789b.jpeg',
    title: 'Devotional Gathering & Temple Prayers',
    category: 'Spiritual & Temple',
    caption: 'Guiding devotees in collective prayers and temple-based spiritual remedies.',
    objectPosition: 'object-[50%_25%]',
  },
  {
    id: 'rg-procession',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.39_2e7a6c74.jpeg',
    title: 'Temple Festival Procession',
    category: 'Spiritual & Temple',
    caption: 'Leading evening temple utsavam processions alongside devotees across Sirumugai and Coimbatore.',
    objectPosition: 'object-[50%_25%]',
  },
  {
    id: 'rg-purohits',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.34__1__776b7e03.jpeg',
    title: 'Vedic Purohit & Astrologer Fellowship',
    category: 'Spiritual & Temple',
    caption: 'Travelling with fellow Vedic scholars and priests for temple consecrations and Kumbabishekams.',
    objectPosition: 'object-[50%_25%]',
  },
];

export const LIFE_TIMELINE: LifeTimelineItem[] = [
  {
    id: 'tl-childhood',
    period: 'Childhood & Class 12',
    category: 'Music & Teaching',
    title: 'Early Devotion to Music & State Flute Honour',
    subtitle: '2nd Place at Tamil Nadu State Level in Flute (Pullankuzhal)',
    description: '',
    highlights: [],
    image: '/assets/aistudio/image_21695912.png',
    imageAlt: 'Sirumugai Sreepathi playing the traditional bamboo flute',
    imageFit: 'contain-dark',
    accentLabel: 'State Flute Award',
  },
  {
    id: 'tl-music-college',
    period: '2006 – 2009',
    category: 'Music & Teaching',
    title: 'Formal Classical Training at Music College',
    subtitle: 'Deepening mastery in Flute, Nadaswaram & Vocal Traditions',
    description: '',
    highlights: [],
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.41_4abe83a9.jpeg',
    imageAlt: 'Sirumugai Sreepathi performing traditional Nadaswaram with Tavil accompaniment',
    objectPosition: 'object-[50%_22%]',
    accentLabel: 'Music College Graduate',
  },
  {
    id: 'tl-teaching-15yrs',
    period: '2011 – Present',
    category: 'Music & Teaching',
    title: '15 Years as Music Educator — 25,000+ Students Mentored',
    subtitle: 'Premier Schools Across Coimbatore, Erode & Tiruppur Districts',
    description: '',
    highlights: [
      'Rathinam Institutions (Coimbatore) & Sri Ramakrishna Vidyalaya (Tiruppur)',
    ],
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.30_c72a5035.jpeg',
    imageAlt: 'Sirumugai Sreepathi conducting a classical music rehearsal with students',
    objectPosition: 'object-[50%_25%]',
    secondaryImage: '/assets/aistudio/image_8e9507ce.png',
    secondaryAlt: 'Teachers Day celebration address at school',
    accentLabel: '25,000+ Students',
  },
  {
    id: 'tl-state-champs',
    period: '2015 – 2019',
    category: 'Music & Teaching',
    title: '5 Consecutive Years of State-Level 1st Place Champions',
    subtitle: 'Unbroken Tamil Nadu State Singing Competition Streak',
    description: '',
    highlights: [],
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.40_9d924880.jpeg',
    imageAlt: 'Travelling with winning music students at Erode Railway Station',
    imageFit: 'contain-dark',
    accentLabel: '5-Year State Streak',
  },
  {
    id: 'tl-delhi-2016',
    period: '2016',
    category: 'Media & Awards',
    title: 'World Music Day Performance Before the Prime Minister of India',
    subtitle: 'New Delhi — Sharing the Stage with World Musicians',
    description: '',
    highlights: [],
    image: '/assets/aistudio/image_35da5248.png',
    imageAlt: 'Sirumugai Sreepathi playing silver flute at World Music Day 2016 in New Delhi',
    objectPosition: 'object-[80%_25%]',
    accentLabel: 'National Milestone',
  },
  {
    id: 'tl-zee-2020',
    period: '2020',
    category: 'Media & Awards',
    title: 'Zee Tamil Sa Re Ga Ma Pa Grand Jury & "Isaiyum Naanum"',
    subtitle: 'Statewide COVID-Lockdown Online Music Outreach',
    description: '',
    highlights: [],
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.26_0bffec33.jpeg',
    imageAlt: 'Sirumugai Sreepathi seated on the Zee Tamil Sa Re Ga Ma Pa Grand Jury panel',
    objectPosition: 'object-[35%_35%]',
    accentLabel: 'Zee Tamil Grand Jury',
  },
  {
    id: 'tl-kalai-2021',
    period: '2021',
    category: 'Music & Teaching',
    title: 'Kalai Thiruvizha State-Level 1st Place Victory',
    subtitle: 'Continuing a Legacy of Artistic Excellence',
    description: '',
    highlights: [],
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.35_8c260e6d.jpeg',
    imageAlt: 'Sirumugai Sreepathi with young Kalai Thiruvizha performers',
    objectPosition: 'object-[65%_62%]',
    accentLabel: 'State 1st Place',
  },
  {
    id: 'tl-phoenix-2022',
    period: '2022',
    category: 'Media & Awards',
    title: 'Phoenix Book of World Records — Pride of Nation',
    subtitle: 'Favourite Music Director Award (Kolangal Pattu) & International Honours',
    description: '',
    highlights: [],
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.42_2c20f47a.jpeg',
    imageAlt: 'Sirumugai Sreepathi honored on the 24 Hours Individual Talent World stage',
    imageFit: 'contain-dark',
    secondaryImage: '/assets/aistudio/image_36c041fb.png',
    secondaryAlt: 'International Indian Star Record official emblem',
    accentLabel: 'World Record',
  },
  {
    id: 'tl-judge-2022-2024',
    period: '2022 – 2024',
    category: 'Music & Teaching',
    title: 'Kalai Thiruvizha Special State Judge — 200+ Stages',
    subtitle: 'Adjudicating Villisai, Classical Vocal & Flute Across Tamil Nadu',
    description: '',
    highlights: [
      'Special State Judge for Kalai Thiruvizha (2022–2024)',
      'Official adjudicator for Villisai, Vocal Music & Flute',
      'Judged across 200+ cultural and collegiate stages',
    ],
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.41__1__6a612669.jpeg',
    imageAlt: 'Sirumugai Sreepathi serving on the Kalai Thiruvizha special state judging panel',
    objectPosition: 'object-[25%_42%]',
    accentLabel: '200+ Stages Judged',
  },
  {
    id: 'tl-social-service',
    period: 'Ongoing Mission',
    category: 'Social Service',
    title: 'Social Service: Pasumai Thaambulam, Annadhanam & Youth Arts',
    subtitle: '25,000+ Tree Saplings · 10 Years Daily Meals · 5,000 Free Student Medals',
    description: '',
    highlights: [
      'Pasumai Thaambulam: 25,000+ tree saplings gifted at wedding celebrations',
      'Amudha Surabhi Jeevakarunya: Daily Annadhanam to 27 people for 10 continuous years',
      'Isaiyum Naanum: Organizing competitions for 5,000 students with free certificates & medals ("An artist in every home")',
    ],
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.21__1__47218dc9.jpeg',
    imageAlt: 'Sirumugai Sreepathi with the green tree symbol for Pasumai Thaambulam Social Service',
    imageFit: 'contain-dark',
    secondaryImage: '/assets/aistudio/image_6f174730.png',
    secondaryAlt: 'Distributing green tree saplings at a wedding under Pasumai Thaambulam',
    accentLabel: 'Social Service',
  },
  {
    id: 'tl-vedic-media',
    period: 'Vedic Lineage & Broadcast',
    category: 'Spiritual & Enterprise',
    title: 'Trending Jothidar, 100+ Kumbabishekams & 500+ Grihapraveshams',
    subtitle: 'Ancestral Jothidam & Purohitam Heritage Celebrated on Television',
    description: '',
    highlights: [],
    image: '/assets/aistudio/image_5956806e.png',
    imageAlt: 'Sirumugai Sreepathi performing Perumal temple sanctum pooja',
    imageFit: 'contain-dark',
    secondaryImage:
      '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.32_8429bfe2.jpeg',
    secondaryAlt: 'Kalaignar TV Trending Jothidar broadcast',
    accentLabel: '100+ Kumbabishekams',
  },
  {
    id: 'tl-enterprise',
    period: 'Present Day',
    category: 'Spiritual & Enterprise',
    title: 'Leadership at Soundarya Group of Companies',
    subtitle: 'Operating Tirupathi A to Z & Tirupathi Foods Pvt. Ltd.',
    description: '',
    highlights: [],
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.46.30__1__3a6a2714.jpeg',
    imageAlt: 'Sirumugai Sreepathi greeting with traditional Namaskaram',
    imageFit: 'contain-dark',
    accentLabel: 'Soundarya Group',
  },
];

export const BOOKS: BookItem[] = [
  {
    id: 'sig-1',
    eyebrow: 'TRADITIONAL HOROSCOPE WRITING',
    title: 'Complete Lifetime Horoscope Book',
    subtitle: 'Hand-Written in a Large Register Book',
    language: 'English',
    synopsis:
      'Prepared traditionally in a large dedicated register/book—mapping your Nakshatra, birth chart houses, planetary periods, and lifetime guidance.',
    mrp: 'Traditional Register',
    accentColor: '#6A1B29',
    coverTheme: 'purple-gold',
    coverTitleTop: 'LIFETIME',
    coverTitleMain: 'TRADITIONAL HOROSCOPE',
    amazonUrl: '#services',
    comingSoon: true,
  },
  {
    id: 'sig-2',
    eyebrow: 'NAVARATNA SPECIALIST',
    title: 'Navaratna & Gemstone Guidance',
    subtitle: 'Planetary Strength & Suitable Gem Selection',
    language: 'English',
    synopsis:
      'Detailed planetary strength analysis to determine which Navaratna gemstone genuinely supports your horoscope, peace of mind, and growth.',
    mrp: 'Navaratna Audit',
    accentColor: '#A66E2E',
    coverTheme: 'royal-blue',
    coverTitleTop: 'NAVARATNA',
    coverTitleMain: 'GEMSTONE CONSULTATION',
    coverHindiSub: 'Sirumugai Sreepathi',
    amazonUrl: '#services',
    comingSoon: true,
  },
  {
    id: 'sig-3',
    eyebrow: 'TEMPLE & SPIRITUAL REMEDIES',
    title: 'Pariharam & Temple Solutions',
    subtitle: 'Temple Visits, Pariharam & Dhaanam',
    language: 'English',
    synopsis:
      'Practical, devotion-centered spiritual solutions including specific temple recommendations, Pariharam guidance, and charity (Dhaanam) suggestions.',
    mrp: 'Spiritual Roadmap',
    accentColor: '#D97706',
    coverTheme: 'obsidian-gold',
    coverTitleTop: 'SPIRITUAL',
    coverTitleMain: 'TEMPLE REMEDIES',
    coverHindiSub: 'Sirumugai Sreepathi',
    amazonUrl: '#services',
    comingSoon: true,
  },
];

export const PODCASTS: PodcastItem[] = [
  {
    id: 'yt-1',
    title: 'Astrology & Spiritual Insights — Short Feature',
    category: 'YOUTUBE SHORTS · SIRUMUGAI SREEPATHI',
    duration: 'YouTube Short',
    headlineOverlay: 'ASTROLOGY INSIGHTS',
    subOverlay: 'YouTube Shorts',
    theme: 'wealth',
    summary:
      'Watch Sirumugai Sreepathi share quick, practical Vedic astrology and spiritual guidance on YouTube Shorts.',
    youtubeId: 'DkGP8Yzth6A',
    youtubeUrl: 'https://youtube.com/shorts/DkGP8Yzth6A?si=z12MUAq_NQAm6g8d',
    isShort: true,
  },
  {
    id: 'yt-2',
    title: 'Television & Astrology Discussion',
    category: 'YOUTUBE · FEATURED DISCUSSION',
    duration: 'Full Video',
    headlineOverlay: 'TELEVISION DISCUSSION',
    subOverlay: 'Featured Video',
    theme: 'myths',
    summary:
      'Full television and digital media discussion featuring Sirumugai Sreepathi on planetary influences and practical life guidance.',
    youtubeId: 'KitMhazOQKE',
    youtubeUrl: 'https://youtu.be/KitMhazOQKE?si=K8yCJvnsAZdle8qX',
    isShort: false,
  },
  {
    id: 'yt-3',
    title: 'Special Interview & Vedic Insights',
    category: 'YOUTUBE · SPECIAL INTERVIEW',
    duration: 'Full Video',
    headlineOverlay: 'SPECIAL INTERVIEW',
    subOverlay: 'Featured Video',
    theme: 'diwali',
    summary:
      'In-depth YouTube interview exploring Nakshatra astrology, Navaratna gemstones, and devotional remedies.',
    youtubeId: '5-vDLZh8Z04',
    youtubeUrl: 'https://youtu.be/5-vDLZh8Z04?si=RSvCtsW3FhlIiLwP',
    isShort: false,
  },
  {
    id: 'yt-4',
    title: 'Spiritual & Temple Remedies — Short Feature',
    category: 'YOUTUBE SHORTS · SIRUMUGAI SREEPATHI',
    duration: 'YouTube Short',
    headlineOverlay: 'SPIRITUAL REMEDIES',
    subOverlay: 'YouTube Shorts',
    theme: 'vastu',
    summary:
      'Watch this YouTube Short highlight with Sirumugai Sreepathi on temple wisdom and positive planetary remedies.',
    youtubeId: 'CrlSJW8_RAE',
    youtubeUrl: 'https://youtube.com/shorts/CrlSJW8_RAE?si=Y8Peilgle4nk78jo',
    isShort: true,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is Sirumugai Sreepathi best known for?',
    answer:
      'Sirumugai Sreepathi is a renowned Tamil astrologer, Vedic purohit, accomplished flutist, and social reformer recognized as "Navaratna Jothidar", "Nakshatra Jothidar", and "Trending Jothidar" across Zee Tamil, Kalaignar TV, Sun TV, and Vijay TV. He is equally celebrated for mentoring 25,000+ music students, officiating 100+ Temple Kumbabishekams, and distributing 25,000+ tree saplings through Pasumai Thaambulam.',
  },
  {
    id: 'faq-2',
    question: 'What services are offered during a consultation?',
    answer:
      'You can consult for Horoscope Reading, Birth Chart Analysis, Marriage Matching (Porutham), Navaratna & Suitable Gemstone Selection, Life Guidance for delayed success or obstacles, Temple & Pariharam Remedies, Dhaanam suggestions, and Traditional Complete Lifetime Horoscope Writing.',
  },
  {
    id: 'faq-3',
    question: 'How does Navaratna Gemstone Consultation work?',
    answer:
      'Rather than recommending gemstones generically, Sirumugai Sreepathi evaluates your complete birth chart, Nakshatra, and planetary strength to identify the exact gemstone or Navaratna combination that harmonizes with your horoscope.',
  },
  {
    id: 'faq-4',
    question: 'What is the Pasumai Thaambulam social service initiative?',
    answer:
      'Pasumai Thaambulam is Sirumugai Sreepathi’s green social service movement encouraging families to gift live tree saplings at wedding ceremonies—having already distributed over 25,000 saplings—alongside 10 continuous years of daily Annadhanam feeding 27 people each day through Amudha Surabhi Jeevakarunya.',
  },
  {
    id: 'faq-5',
    question: 'What is included in Traditional Horoscope Writing?',
    answer:
      'A Complete Lifetime Horoscope is carefully prepared and written traditionally in a large register/book, giving you and your family an enduring reference covering birth chart details, planetary cycles, and lifelong guidance.',
  },
  {
    id: 'faq-6',
    question: 'How can I book a consultation with Sirumugai Sreepathi?',
    answer:
      'Click "Consult Now" or "Book Consultation" on any service card to connect directly with our consultation desk on WhatsApp, where you can share your preferred time and birth details (Date, Time, and Place of Birth).',
  },
];
