import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import {
  SITE_URL,
  routesSEO,
  organizationSchema,
  websiteSchema,
  featuredVideosSchema,
} from '../data/seoConfig';

function getRouteKey(pathname) {
  const clean = pathname.replace(/\/$/, '') || '/';
  if (clean === '/') return 'home';
  if (clean === '/about') return 'about';
  if (clean === '/services/video-production') return 'videoProduction';
  if (clean === '/services/television-advertising') return 'televisionAdvertising';
  if (clean === '/services/digital-marketing') return 'digitalMarketing';
  if (clean === '/services/creative-content') return 'creativeContent';
  if (clean === '/services/event-media-coverage') return 'eventMediaCoverage';
  if (clean === '/services/brand-promotions') return 'brandPromotions';
  if (clean === '/videos') return 'videos';
  if (clean === '/contact') return 'contact';
  return 'home';
}

function updateMetaTag(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function updateCanonical(url) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', url);
}

function injectJsonLd(id, data) {
  let script = document.getElementById(id);
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export const SeoManager = () => {
  const { pathname } = useLocation();
  const { lang, isRTL } = useLanguage();

  useEffect(() => {
    const routeKey = getRouteKey(pathname);
    const seo = routesSEO[routeKey] || routesSEO.home;

    // 1. Title & Primary Meta
    document.title = seo.title;
    updateMetaTag('name', 'description', seo.description);
    updateMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    updateMetaTag('name', 'author', 'YSA Media L.L.C');
    updateMetaTag('name', 'theme-color', '#080808');

    // 2. Canonical URL
    updateCanonical(seo.canonical);

    // 3. Open Graph (Facebook / LinkedIn)
    updateMetaTag('property', 'og:site_name', 'YSA Media Dubai');
    updateMetaTag('property', 'og:title', seo.title);
    updateMetaTag('property', 'og:description', seo.description);
    updateMetaTag('property', 'og:url', seo.canonical);
    updateMetaTag('property', 'og:type', seo.ogType);
    updateMetaTag('property', 'og:image', seo.ogImage);
    updateMetaTag('property', 'og:locale', lang === 'ar' ? 'ar_AE' : 'en_US');
    if (lang === 'ar') {
      updateMetaTag('property', 'og:locale:alternate', 'en_US');
    } else {
      updateMetaTag('property', 'og:locale:alternate', 'ar_AE');
    }

    // 4. Twitter / X Cards
    updateMetaTag('name', 'twitter:card', 'summary_large_image');
    updateMetaTag('name', 'twitter:title', seo.title);
    updateMetaTag('name', 'twitter:description', seo.description);
    updateMetaTag('name', 'twitter:image', seo.ogImage);

    // 5. HTML lang & dir
    document.documentElement.lang = lang;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';

    // 6. JSON-LD Structured Data
    injectJsonLd('schema-organization', organizationSchema);
    injectJsonLd('schema-website', websiteSchema);

    // WebPage Schema
    const webPageSchema = {
      '@context': 'https://schema.org',
      '@type': seo.schemaType,
      '@id': `${seo.canonical}#webpage`,
      url: seo.canonical,
      name: seo.title,
      description: seo.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      inLanguage: lang,
    };
    injectJsonLd('schema-webpage', webPageSchema);

    // BreadcrumbList Schema for interior pages
    if (seo.breadcrumbName) {
      const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: seo.breadcrumbName,
            item: seo.canonical,
          },
        ],
      };
      injectJsonLd('schema-breadcrumb', breadcrumbSchema);
    } else {
      const existingBreadcrumb = document.getElementById('schema-breadcrumb');
      if (existingBreadcrumb) existingBreadcrumb.remove();
    }

    // VideoObject Schema for Home and Videos pages
    if (routeKey === 'home' || routeKey === 'videos') {
      injectJsonLd('schema-videos', featuredVideosSchema);
    } else {
      const existingVideos = document.getElementById('schema-videos');
      if (existingVideos) existingVideos.remove();
    }
  }, [pathname, lang, isRTL]);

  return null;
};

export default SeoManager;
