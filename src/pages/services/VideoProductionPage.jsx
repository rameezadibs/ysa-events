import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Film } from 'lucide-react';
import ServicePageShell from '../../components/services/ServicePageShell';
import ServiceRelatedAndCTA from '../../components/services/ServiceRelatedAndCTA';
import { useLanguage } from '../../context/LanguageContext';
import { servicePagesContent } from '../../data/servicesData';

export const VideoProductionPage = () => {
  const { lang } = useLanguage();
  const isArabic = lang === 'ar';
  const reducedMotion = useReducedMotion();
  const copy = servicePagesContent.videoProduction[lang] || servicePagesContent.videoProduction.en;

  return (
    <ServicePageShell>
      {/* 1. CINEMA WIDESCREEN VIEWFINDER HERO ("THE DIRECTOR'S FRAME") */}
      <section className="relative min-h-[88vh] bg-obsidian text-purewhite pt-28 pb-12 flex flex-col justify-between overflow-hidden border-b border-charcoal">
        {/* Background Cinema Set Photograph with Widescreen Masking */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <img
            src="/services/vp-hero.jpg"
            alt={copy.heroAlt}
            width={1440}
            height={810}
            loading="eager"
            className="w-full h-full object-cover object-center opacity-45 contrast-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/65 to-obsidian/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/45 to-transparent" />
        </div>

        {/* Optical Viewfinder Corner Reticles */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 flex-1 flex flex-col justify-between">
          {/* Top Camera Slate Bar */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="flex flex-wrap items-center justify-between gap-4 border-b border-purewhite/15 pb-4"
          >
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.26em] text-ivory/90">
              <span className="w-2 h-2 rounded-full bg-signature-red animate-pulse" />
              <span>{copy.eyebrow}</span>
            </div>
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.25em] text-ivory/55">
              2.39:1 // {copy.heroMeta}
            </span>
          </motion.div>

          {/* Center-Lower Cinematic Headline Block */}
          <div className="my-auto py-12 lg:py-16 relative">
            {/* Subtle Viewfinder Brackets */}
            <div className="relative max-w-4xl p-4 sm:p-8 border-l border-signature-red/60">
              <span aria-hidden="true" className="absolute top-0 right-0 w-6 h-6 border-t border-r border-purewhite/25" />
              <span aria-hidden="true" className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-purewhite/25" />

              <h1 className="uppercase tracking-tight leading-[0.88] select-none">
                <motion.span
                  initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className={`block font-extrabold text-4xl sm:text-6xl lg:text-8xl text-purewhite ${
                    isArabic ? 'font-arabic' : 'font-space'
                  }`}
                >
                  {copy.headlineLine1}
                </motion.span>
                <motion.span
                  initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className={`block font-extrabold text-4xl sm:text-6xl lg:text-8xl text-purewhite ${
                    isArabic ? 'font-arabic' : 'font-space'
                  }`}
                >
                  {copy.headlineLine2}
                </motion.span>
                <motion.span
                  initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className={`block italic font-semibold text-5xl sm:text-7xl lg:text-[6.2rem] text-signature-red pt-1 ${
                    isArabic ? 'font-arabic-serif' : 'font-cormorant'
                  }`}
                >
                  {copy.headlineLine3}
                </motion.span>
              </h1>
            </div>
          </div>

          {/* Bottom Director Aperture Strip */}
          <div className="pt-4 border-t border-purewhite/15 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-ivory/50">
            <span className="inline-flex items-center gap-2">
              <Film className="w-3.5 h-3.5 text-signature-red" />
              <span>YSA STUDIO &amp; LOCATION UNIT</span>
            </span>
            <span className="hidden sm:inline">DUBAI // UNITED ARAB EMIRATES</span>
          </div>
        </div>
      </section>

      {/* 2. SERVICE INTRODUCTION — WARM IVORY EDITORIAL STATEMENT */}
      <section className="w-full bg-ivory text-obsidian pt-10 sm:pt-14 pb-10 sm:pb-12 border-b border-obsidian/15 selection:bg-signature-red selection:text-purewhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-3">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-6 h-[1.5px] bg-signature-red" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-signature-red">
                  {copy.sequenceLabel}
                </span>
              </div>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-obsidian/55">
                08 PRODUCTION FORMATS
              </p>
            </div>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-9 font-cormorant italic text-2xl sm:text-4xl lg:text-[2.65rem] leading-[1.2] text-obsidian font-semibold"
            >
              “{copy.intro}”
            </motion.p>
          </div>
        </div>
      </section>

      {/* 3. FILM-INSPIRED SHOT LIST SEQUENCE (8 OFFERINGS) */}
      <section className="w-full bg-obsidian text-purewhite pt-8 sm:pt-12 pb-8 sm:pb-12 border-b border-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-charcoal pb-6">
            <div>
              <span className="block font-mono text-xs uppercase tracking-[0.26em] text-signature-red mb-2">
                {copy.sequenceLabel}
              </span>
              <h2
                className={`text-3xl sm:text-5xl font-bold uppercase tracking-tight text-purewhite ${
                  isArabic ? 'font-arabic' : 'font-space'
                }`}
              >
                {copy.sequenceHeading}
              </h2>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ivory/45">
              PRE-PROD · SHOOT · DELIVERY
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 border-t border-charcoal">
            {copy.offerings.map((item, idx) => (
              <motion.div
                key={item.code}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: (idx % 4) * 0.05 }}
                className="group py-6 border-b border-charcoal flex items-start justify-between gap-6 transition-colors hover:bg-charcoal/20 px-2"
              >
                <div className="space-y-1.5">
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-mono text-xs font-bold text-signature-red tracking-wider">
                      {item.code}
                    </span>
                    <h3
                      className={`text-lg sm:text-xl font-bold uppercase tracking-wide text-purewhite group-hover:text-signature-red transition-colors ${
                        isArabic ? 'font-arabic tracking-normal' : 'font-space'
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p className="font-inter text-sm text-ivory/70 leading-relaxed ps-14">
                    {item.note}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="font-mono text-[10px] text-ivory/30 group-hover:text-signature-red transition-colors shrink-0 mt-1"
                >
                  24FPS
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BEHIND-THE-SCENES CONTACT SHEET SHOWCASE */}
      <section className="w-full bg-charcoal-dark text-purewhite pt-8 sm:pt-12 pb-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-12 items-end">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="w-6 h-[1.5px] bg-signature-red" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-signature-red">
                  {copy.btsEyebrow}
                </span>
              </div>
              <h2
                className={`text-3xl sm:text-5xl font-bold uppercase tracking-tight leading-[0.95] text-purewhite ${
                  isArabic ? 'font-arabic' : 'font-space'
                }`}
              >
                {copy.btsTitle}
              </h2>
            </div>

            <p className="lg:col-span-6 font-inter text-sm sm:text-base text-ivory/75 leading-relaxed">
              {copy.btsBody}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {copy.btsFrames.map((frame, i) => {
              const spanClass =
                i === 0 ? 'md:col-span-6' : i === 1 ? 'md:col-span-3 md:mt-8' : 'md:col-span-3';
              const aspectClass =
                i === 0 ? 'aspect-[16/10]' : i === 1 ? 'aspect-[4/3]' : 'aspect-[4/4]';

              return (
                <motion.figure
                  key={frame.tag}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className={`group ${spanClass}`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-ivory/50 pb-2 border-b border-charcoal mb-3">
                    <span className="text-signature-red font-bold">{frame.tag}</span>
                  </div>
                  <div className={`relative w-full ${aspectClass} overflow-hidden bg-obsidian border border-charcoal`}>
                    <img
                      src={frame.image}
                      alt={frame.alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 contrast-[1.04]"
                    />
                  </div>
                  <figcaption className="pt-3 font-inter text-xs text-ivory/70">
                    {frame.caption}
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. RELATED SERVICES & REQUIRED CTA */}
      <ServiceRelatedAndCTA relatedIds={['television-advertising', 'creative-content']} />
    </ServicePageShell>
  );
};

export default VideoProductionPage;
