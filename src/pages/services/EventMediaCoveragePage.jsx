import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Camera } from 'lucide-react';
import ServicePageShell from '../../components/services/ServicePageShell';
import ServiceRelatedAndCTA from '../../components/services/ServiceRelatedAndCTA';
import { useLanguage } from '../../context/LanguageContext';
import { servicePagesContent } from '../../data/servicesData';

export const EventMediaCoveragePage = () => {
  const { lang } = useLanguage();
  const isArabic = lang === 'ar';
  const reducedMotion = useReducedMotion();
  const copy =
    servicePagesContent.eventMediaCoverage[lang] ||
    servicePagesContent.eventMediaCoverage.en;

  return (
    <ServicePageShell>
      {/* 1. IMMERSIVE WIDE DOCUMENTARY CONFERENCE HERO ("NEVER MISS THE MOMENT") */}
      <section className="relative min-h-[72vh] bg-obsidian text-purewhite pt-28 pb-4 flex flex-col justify-between overflow-hidden border-b border-charcoal">
        <div className="absolute inset-0 pointer-events-none select-none">
          <img
            src="/services/ev-hero.jpg"
            alt={copy.heroAlt}
            width={1280}
            height={720}
            loading="eager"
            className="w-full h-full object-cover object-center opacity-45 contrast-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/65 to-obsidian/65" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-purewhite/15 pb-4">
            <div className="inline-flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.26em] text-signature-red">
              <Camera className="w-3.5 h-3.5" />
              <span>{copy.eyebrow}</span>
            </div>
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-ivory/55">
              CONFERENCES · EXHIBITIONS · SUMMITS
            </span>
          </div>

          <div className="my-auto py-12 lg:py-16 max-w-4xl">
            <h1 className="uppercase tracking-tight leading-[0.88] select-none">
              <motion.span
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65 }}
                className={`block font-extrabold text-4xl sm:text-6xl lg:text-8xl text-purewhite ${
                  isArabic ? 'font-arabic' : 'font-space'
                }`}
              >
                {copy.headlineLine1}
              </motion.span>
              <motion.span
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08 }}
                className={`block font-extrabold text-4xl sm:text-6xl lg:text-8xl text-ivory/85 ${
                  isArabic ? 'font-arabic' : 'font-space'
                }`}
              >
                {copy.headlineLine2}
              </motion.span>
              <motion.span
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.16 }}
                className={`block italic font-semibold text-5xl sm:text-7xl lg:text-[6.2rem] text-signature-red pt-1 ${
                  isArabic ? 'font-arabic-serif' : 'font-cormorant'
                }`}
              >
                {copy.headlineLine3}
              </motion.span>
            </h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24 }}
              className="mt-8 font-inter text-base sm:text-xl text-ivory/90 max-w-2xl leading-relaxed border-s-2 border-signature-red ps-5"
            >
              {copy.intro}
            </motion.p>
          </div>

          <div className="pt-4 border-t border-purewhite/15 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-ivory/50">
            <span>DOCUMENTARY UNIT // ON-SITE DISPATCH</span>
            <span>MULTI-CAMERA &amp; HIGHLIGHT TURNAROUND</span>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL DISPATCH INDEX — 7 COVERAGE ENVIRONMENTS */}
      <section className="w-full bg-ivory text-obsidian pt-4 sm:pt-5 pb-2 sm:pb-3 border-b border-obsidian/15 selection:bg-signature-red selection:text-purewhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="w-6 h-[1.5px] bg-signature-red" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-signature-red">
                  {copy.offeringsEyebrow}
                </span>
              </div>
              <h2
                className={`text-3xl sm:text-5xl font-bold uppercase tracking-tight leading-[0.94] text-obsidian ${
                  isArabic ? 'font-arabic' : 'font-space'
                }`}
              >
                {copy.offeringsTitle}
              </h2>
            </div>

            <div className="lg:col-span-7 divide-y divide-obsidian/15 border-y border-obsidian/15">
              {copy.offerings.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 group"
                >
                  <div className="flex items-baseline gap-4 shrink-0">
                    <span className="font-mono text-xs font-bold text-signature-red">
                      {item.id}
                    </span>
                    <h3
                      className={`text-xl sm:text-2xl font-bold uppercase tracking-tight text-obsidian group-hover:text-signature-red transition-colors ${
                        isArabic ? 'font-arabic' : 'font-space'
                      }`}
                    >
                      {item.name}
                    </h3>
                  </div>
                  <p className="font-inter text-xs sm:text-sm text-obsidian/70 sm:text-end max-w-xs">
                    {item.caption}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. WIDE DOCUMENTARY FIELD GALLERY */}
      <section className="w-full bg-obsidian text-purewhite pt-2 sm:pt-3 pb-8 sm:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 mb-10 border-b border-charcoal">
            <div className="lg:col-span-6">
              <span className="block font-mono text-xs font-bold uppercase tracking-[0.26em] text-signature-red mb-2">
                {copy.documentaryEyebrow}
              </span>
              <h2
                className={`text-3xl sm:text-5xl font-bold uppercase tracking-tight leading-[0.95] text-purewhite ${
                  isArabic ? 'font-arabic' : 'font-space'
                }`}
              >
                {copy.documentaryTitle}
              </h2>
            </div>
            <p className="lg:col-span-6 font-inter text-sm sm:text-base text-ivory/75 leading-relaxed">
              {copy.documentaryBody}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {copy.galleryFrames.map((frame, i) => (
              <motion.figure
                key={frame.caption}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-charcoal-dark border border-charcoal overflow-hidden group"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={frame.image}
                    alt={frame.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="px-4 py-3 border-t border-charcoal flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-ivory/65">
                  <span>{frame.caption}</span>
                  <span className="w-2 h-2 rounded-full bg-signature-red" />
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4. RELATED SERVICES & REQUIRED CTA */}
      <ServiceRelatedAndCTA relatedIds={['video-production', 'brand-promotions']} />
    </ServicePageShell>
  );
};

export default EventMediaCoveragePage;
