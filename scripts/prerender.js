import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

const SITE_URL = 'https://ysamedia.ae';

const routes = [
  {
    path: '/',
    file: 'index.html',
    title: 'YSA Media Dubai | Video Production, TV Advertising & Digital Marketing',
    description: 'YSA Media Dubai provides professional video production, filming, TV advertising, digital marketing and brand promotion solutions in the UAE.',
    canonical: `${SITE_URL}/`,
    ogType: 'website',
    ogImage: `${SITE_URL}/images/ysa-approved-reference.png`,
    h1: 'Bringing Your Brand to Life | YSA Media Dubai',
    summary: 'YSA Media L.L.C is a Dubai-based media and marketing company delivering professional video production, TV advertising, digital marketing, brand promotions, event management, and television broadcasting in the UAE.'
  },
  {
    path: '/about',
    file: 'about/index.html',
    title: 'About YSA Media Dubai | Creative Media & Production Company',
    description: 'Learn about YSA Media L.L.C, a Dubai-based media and marketing company delivering professional video production, television advertising and creative brand promotions.',
    canonical: `${SITE_URL}/about`,
    ogType: 'article',
    ogImage: `${SITE_URL}/about/hero-backstage.jpg`,
    h1: 'About YSA Media Dubai | The Work Behind the Wonder',
    summary: 'Learn about YSA Media L.L.C, a dynamic Dubai-based media and marketing company delivering professional video production, television advertising, digital marketing, and live event production.'
  },
  {
    path: '/services/video-production',
    file: 'services/video-production/index.html',
    title: 'Video Production & Professional Filming in Dubai | YSA Media',
    description: 'Corporate videos, promotional films, documentaries, commercial shoots, interviews and photography crafted in Dubai and across the UAE by YSA Media.',
    canonical: `${SITE_URL}/services/video-production`,
    ogType: 'website',
    ogImage: `${SITE_URL}/services/vp-hero.jpg`,
    h1: 'Great Stories Deserve To Be Told Beautifully | Video Production Dubai',
    summary: 'Corporate videos, promotional films, documentaries, product videos, interviews, commercial shoots, professional photography and post-production by YSA Media Dubai.'
  },
  {
    path: '/services/television-advertising',
    file: 'services/television-advertising/index.html',
    title: 'Television Advertising & KAY2 TV Partnerships | YSA Media Dubai',
    description: 'TV commercials, sponsored programmes, business interviews, product placements and broadcast opportunities through KAY2 TV in Dubai and the UAE.',
    canonical: `${SITE_URL}/services/television-advertising`,
    ogType: 'website',
    ogImage: `${SITE_URL}/services/tv-hero.jpg`,
    h1: 'Your Brand. Their Screen. Every Opportunity. | Television Advertising Dubai',
    summary: 'Television commercials, sponsored programmes, business interviews, product placements, brand integration and sponsorship opportunities via KAY2 TV with YSA Media.'
  },
  {
    path: '/services/digital-marketing',
    file: 'services/digital-marketing/index.html',
    title: 'Digital Marketing & Brand Strategy in Dubai | YSA Media',
    description: 'Social media marketing, targeted digital advertising campaigns, content strategy, audience engagement and online brand development by YSA Media Dubai.',
    canonical: `${SITE_URL}/services/digital-marketing`,
    ogType: 'website',
    ogImage: `${SITE_URL}/services/dm-hero.jpg`,
    h1: "Don't Just Appear. Make An Impression. | Digital Marketing Dubai",
    summary: 'Social media marketing, digital advertising campaigns, content strategies, audience engagement and online brand development by YSA Media.'
  },
  {
    path: '/services/creative-content',
    file: 'services/creative-content/index.html',
    title: 'Creative Content & Post-Production Studio in Dubai | YSA Media',
    description: 'Video editing, motion graphics, promotional reels, graphic design and creative advertising materials finished frame by frame at YSA Media Dubai.',
    canonical: `${SITE_URL}/services/creative-content`,
    ogType: 'website',
    ogImage: `${SITE_URL}/services/cc-hero.jpg`,
    h1: "It's All In The Details. | Creative Content & Post-Production Dubai",
    summary: 'Video editing, motion graphics, promotional reels, graphic designing, social media content and creative advertising materials from YSA Media Dubai.'
  },
  {
    path: '/services/event-media-coverage',
    file: 'services/event-media-coverage/index.html',
    title: 'Event & Media Coverage Services in Dubai | YSA Media',
    description: 'Multi-camera event coverage for corporate summits, conferences, exhibitions, product launches, press conferences and highlight films in Dubai.',
    canonical: `${SITE_URL}/services/event-media-coverage`,
    ogType: 'website',
    ogImage: `${SITE_URL}/services/ev-hero.jpg`,
    h1: 'The Moment Happens Once. Make It Last. | Event & Media Coverage Dubai',
    summary: 'Corporate events, exhibitions, conferences, product launches, press conferences, interviews and event highlight videos by YSA Media Dubai.'
  },
  {
    path: '/services/brand-promotions',
    file: 'services/brand-promotions/index.html',
    title: 'Brand Promotions & Sponsorships in Dubai | YSA Media',
    description: 'Business profiling, branded content, sponsorship campaigns, product showcases and customized promotional packages by YSA Media Dubai.',
    canonical: `${SITE_URL}/services/brand-promotions`,
    ogType: 'website',
    ogImage: `${SITE_URL}/services/bp-hero.jpg`,
    h1: 'Put Your Brand Where It Belongs. | Brand Promotions & Sponsorships Dubai',
    summary: 'Business profiling, branded content, sponsorship campaigns, product showcases and customized promotional packages from YSA Media Dubai.'
  },
  {
    path: '/videos',
    file: 'videos/index.html',
    title: 'Videos & Television Productions | YSA Media Dubai',
    description: 'Explore video production, television programmes, media content and broadcasting-related videos from YSA Media Dubai.',
    canonical: `${SITE_URL}/videos`,
    ogType: 'video.other',
    ogImage: `${SITE_URL}/home/showcase3.png`,
    h1: 'Videos & Television Productions | YSA Media Dubai',
    summary: 'Explore broadcast television programmes, video production showcases, and media content from YSA Media Dubai and partner network KAY2 TV.'
  },
  {
    path: '/contact',
    file: 'contact/index.html',
    title: 'Contact YSA Media Dubai | Video Production & TV Advertising',
    description: 'Contact YSA Media Dubai for professional filming, video production, television advertising, digital marketing, event services and media partnership enquiries.',
    canonical: `${SITE_URL}/contact`,
    ogType: 'website',
    ogImage: `${SITE_URL}/contact/hero-intercom.jpg`,
    h1: 'Contact YSA Media Dubai | Let\'s Make Contact',
    summary: 'Direct contact channels for YSA Media Dubai: WhatsApp and email communications for video production, television advertising, digital marketing, and event enquiries in Dubai and the UAE.'
  }
];

function prerender() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.error('dist/index.html not found. Run vite build first.');
    process.exit(1);
  }

  const baseHtml = fs.readFileSync(templatePath, 'utf-8');

  routes.forEach(route => {
    let html = baseHtml;

    // Replace Title
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${route.title}</title>`);

    // Replace Meta Description
    html = html.replace(/<meta\s+name=["']description["']\s+content=["'][\s\S]*?["']\s*\/?>/i, `<meta name="description" content="${route.description}" />`);

    // Replace Canonical
    html = html.replace(/<link\s+rel=["']canonical["']\s+href=["'][\s\S]*?["']\s*\/?>/i, `<link rel="canonical" href="${route.canonical}" />`);

    // Replace Open Graph Tags
    html = html.replace(/<meta\s+property=["']og:title["']\s+content=["'][\s\S]*?["']\s*\/?>/i, `<meta property="og:title" content="${route.title}" />`);
    html = html.replace(/<meta\s+property=["']og:description["']\s+content=["'][\s\S]*?["']\s*\/?>/i, `<meta property="og:description" content="${route.description}" />`);
    html = html.replace(/<meta\s+property=["']og:url["']\s+content=["'][\s\S]*?["']\s*\/?>/i, `<meta property="og:url" content="${route.canonical}" />`);
    html = html.replace(/<meta\s+property=["']og:type["']\s+content=["'][\s\S]*?["']\s*\/?>/i, `<meta property="og:type" content="${route.ogType}" />`);
    html = html.replace(/<meta\s+property=["']og:image["']\s+content=["'][\s\S]*?["']\s*\/?>/i, `<meta property="og:image" content="${route.ogImage}" />`);

    // Replace Twitter Tags
    html = html.replace(/<meta\s+name=["']twitter:title["']\s+content=["'][\s\S]*?["']\s*\/?>/i, `<meta name="twitter:title" content="${route.title}" />`);
    html = html.replace(/<meta\s+name=["']twitter:description["']\s+content=["'][\s\S]*?["']\s*\/?>/i, `<meta name="twitter:description" content="${route.description}" />`);
    html = html.replace(/<meta\s+name=["']twitter:image["']\s+content=["'][\s\S]*?["']\s*\/?>/i, `<meta name="twitter:image" content="${route.ogImage}" />`);

    // Insert crawlable static noscript/prerender content inside #root for search engine bots
    const crawlableFallback = `
      <div id="seo-prerender" class="sr-only" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;">
        <h1>${route.h1}</h1>
        <p>${route.summary}</p>
        <nav aria-label="Main Navigation">
          <ul>
            <li><a href="${SITE_URL}/">Home</a></li>
            <li><a href="${SITE_URL}/about">About Us</a></li>
            <li><a href="${SITE_URL}/services/video-production">Video Production &amp; Professional Filming</a></li>
            <li><a href="${SITE_URL}/services/television-advertising">Television Advertising</a></li>
            <li><a href="${SITE_URL}/services/digital-marketing">Digital Marketing</a></li>
            <li><a href="${SITE_URL}/services/creative-content">Creative Content &amp; Post-Production</a></li>
            <li><a href="${SITE_URL}/services/event-media-coverage">Event &amp; Media Coverage</a></li>
            <li><a href="${SITE_URL}/services/brand-promotions">Brand Promotions &amp; Sponsorships</a></li>
            <li><a href="${SITE_URL}/videos">Videos</a></li>
            <li><a href="${SITE_URL}/contact">Contact</a></li>
          </ul>
        </nav>
      </div>`;

    html = html.replace('<div id="root"></div>', `<div id="root">${crawlableFallback}</div>`);

    const targetFilePath = path.join(distDir, route.file);
    const targetDir = path.dirname(targetFilePath);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    fs.writeFileSync(targetFilePath, html, 'utf-8');
    console.log(`Prerendered: ${route.path} -> ${route.file}`);
  });

  // Also create 404.html copying index.html for SPA fallback
  fs.copyFileSync(path.join(distDir, 'index.html'), path.join(distDir, '404.html'));
  console.log('Created dist/404.html for SPA static hosting fallback.');
}

prerender();
