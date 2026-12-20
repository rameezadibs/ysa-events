/**
 * Centralized SEO configuration & route metadata for YSA Media.
 * Production Domain: https://ysamedia.ae
 */

export const SITE_URL = 'https://ysamedia.ae';

export const routesSEO = {
  home: {
    path: '/',
    canonical: `${SITE_URL}/`,
    title: 'YSA Media Dubai | Video Production, TV Advertising & Digital Marketing',
    description:
      'YSA Media Dubai provides professional video production, filming, TV advertising, digital marketing and brand promotion solutions in the UAE.',
    ogType: 'website',
    ogImage: `${SITE_URL}/images/ysa-approved-reference.png`,
    schemaType: 'WebSite',
  },
  about: {
    path: '/about',
    canonical: `${SITE_URL}/about`,
    title: 'About YSA Media Dubai | Creative Media & Production Company',
    description:
      'Learn about YSA Media L.L.C, a Dubai-based media and marketing company delivering professional video production, television advertising and creative brand promotions.',
    ogType: 'article',
    ogImage: `${SITE_URL}/about/hero-backstage.jpg`,
    schemaType: 'AboutPage',
    breadcrumbName: 'About Us',
  },
  videoProduction: {
    path: '/services/video-production',
    canonical: `${SITE_URL}/services/video-production`,
    title: 'Video Production & Professional Filming in Dubai | YSA Media',
    description:
      'Corporate videos, promotional films, documentaries, commercial shoots, interviews and photography crafted in Dubai and across the UAE by YSA Media.',
    ogType: 'website',
    ogImage: `${SITE_URL}/services/vp-hero.jpg`,
    schemaType: 'Service',
    serviceType: 'Video Production & Professional Filming',
    breadcrumbName: 'Video Production & Professional Filming',
  },
  televisionAdvertising: {
    path: '/services/television-advertising',
    canonical: `${SITE_URL}/services/television-advertising`,
    title: 'Television Advertising & KAY2 TV Partnerships | YSA Media Dubai',
    description:
      'TV commercials, sponsored programmes, business interviews, product placements and broadcast opportunities through KAY2 TV in Dubai and the UAE.',
    ogType: 'website',
    ogImage: `${SITE_URL}/services/tv-hero.jpg`,
    schemaType: 'Service',
    serviceType: 'Television Advertising',
    breadcrumbName: 'Television Advertising',
  },
  digitalMarketing: {
    path: '/services/digital-marketing',
    canonical: `${SITE_URL}/services/digital-marketing`,
    title: 'Digital Marketing & Brand Strategy in Dubai | YSA Media',
    description:
      'Social media marketing, targeted digital advertising campaigns, content strategy, audience engagement and online brand development by YSA Media Dubai.',
    ogType: 'website',
    ogImage: `${SITE_URL}/services/dm-hero.jpg`,
    schemaType: 'Service',
    serviceType: 'Digital Marketing',
    breadcrumbName: 'Digital Marketing',
  },
  creativeContent: {
    path: '/services/creative-content',
    canonical: `${SITE_URL}/services/creative-content`,
    title: 'Creative Content & Post-Production Studio in Dubai | YSA Media',
    description:
      'Video editing, motion graphics, promotional reels, graphic design and creative advertising materials finished frame by frame at YSA Media Dubai.',
    ogType: 'website',
    ogImage: `${SITE_URL}/services/cc-hero.jpg`,
    schemaType: 'Service',
    serviceType: 'Creative Content & Post-Production',
    breadcrumbName: 'Creative Content & Post-Production',
  },
  eventMediaCoverage: {
    path: '/services/event-media-coverage',
    canonical: `${SITE_URL}/services/event-media-coverage`,
    title: 'Event & Media Coverage Services in Dubai | YSA Media',
    description:
      'Multi-camera event coverage for corporate summits, conferences, exhibitions, product launches, press conferences and highlight films in Dubai.',
    ogType: 'website',
    ogImage: `${SITE_URL}/services/ev-hero.jpg`,
    schemaType: 'Service',
    serviceType: 'Event & Media Coverage',
    breadcrumbName: 'Event & Media Coverage',
  },
  brandPromotions: {
    path: '/services/brand-promotions',
    canonical: `${SITE_URL}/services/brand-promotions`,
    title: 'Brand Promotions & Sponsorships in Dubai | YSA Media',
    description:
      'Business profiling, branded content, sponsorship campaigns, product showcases and customized promotional packages by YSA Media Dubai.',
    ogType: 'website',
    ogImage: `${SITE_URL}/services/bp-hero.jpg`,
    schemaType: 'Service',
    serviceType: 'Brand Promotions & Sponsorships',
    breadcrumbName: 'Brand Promotions & Sponsorships',
  },
  videos: {
    path: '/videos',
    canonical: `${SITE_URL}/videos`,
    title: 'Videos & Television Productions | YSA Media Dubai',
    description:
      'Explore video production, television programmes, media content and broadcasting-related videos from YSA Media Dubai.',
    ogType: 'video.other',
    ogImage: `${SITE_URL}/home/showcase3.png`,
    schemaType: 'CollectionPage',
    breadcrumbName: 'Videos',
  },
  contact: {
    path: '/contact',
    canonical: `${SITE_URL}/contact`,
    title: 'Contact YSA Media Dubai | Video Production & TV Advertising',
    description:
      'Contact YSA Media Dubai for professional filming, video production, television advertising, digital marketing, event services and media partnership enquiries.',
    ogType: 'website',
    ogImage: `${SITE_URL}/contact/hero-intercom.jpg`,
    schemaType: 'ContactPage',
    breadcrumbName: 'Contact',
  },
};

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness'],
  '@id': `${SITE_URL}/#organization`,
  name: 'YSA Media L.L.C',
  alternateName: ['YSA Media', 'YSA Media Dubai'],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/images/ysa-approved-reference.png`,
  description:
    'Dubai-based media and marketing company specializing in video production, TV advertising, digital marketing, event management, and broadcasting.',
  email: 'info@ysamedia.ae',
  telephone: '+971504611230',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dubai',
    addressRegion: 'Dubai',
    addressCountry: 'AE',
  },
  areaServed: [
    { '@type': 'City', name: 'Dubai' },
    { '@type': 'Country', name: 'United Arab Emirates' },
    { '@type': 'AdministrativeArea', name: 'GCC' },
  ],
  sameAs: [
    'https://youtube.com/@KAY2TELEVISION',
  ],
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: 'YSA Media Dubai',
  description:
    'YSA Media Dubai provides professional video production, filming, TV advertising, digital marketing and brand promotion solutions in the UAE.',
  publisher: {
    '@id': `${SITE_URL}/#organization`,
  },
  inLanguage: ['en', 'ar'],
};

export const featuredVideosSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: 'Dais Pardais – Dubai Special Broadcast',
    description: 'YSA Media television media partnership broadcast covering business success stories and corporate brand promotions in Dubai.',
    thumbnailUrl: 'https://img.youtube.com/vi/dXbGO6JM4j4/maxresdefault.jpg',
    uploadDate: '2024-01-15T08:00:00+04:00',
    embedUrl: 'https://www.youtube-nocookie.com/embed/dXbGO6JM4j4',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: 'KAY2 Sahar – Morning Show Broadcast',
    description: 'KAY2 Sahar television broadcast featuring lifestyle, wellness, and sponsored brand integrations from YSA Media.',
    thumbnailUrl: 'https://img.youtube.com/vi/F31Bb3sRyOQ/maxresdefault.jpg',
    uploadDate: '2024-02-10T08:00:00+04:00',
    embedUrl: 'https://www.youtube-nocookie.com/embed/F31Bb3sRyOQ',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: 'Emirates Diary – Special Featured Programme',
    description: 'Special featured programme covering business promotions, exhibitions, and executive interviews in the UAE.',
    thumbnailUrl: 'https://img.youtube.com/vi/qXvD_FYF-uA/maxresdefault.jpg',
    uploadDate: '2024-03-01T08:00:00+04:00',
    embedUrl: 'https://www.youtube-nocookie.com/embed/qXvD_FYF-uA',
  },
];
