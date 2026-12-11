import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import ServicePageShell from '../../components/services/ServicePageShell';
import ServiceRelatedAndCTA from '../../components/services/ServiceRelatedAndCTA';
import { useLanguage } from '../../context/LanguageContext';
import { servicePagesContent } from '../../data/servicesData';

export const CreativeContentPage = () => {
  const { lang } = useLanguage();
  const isArabic = lang === 'ar';
  const reducedMotion = useReducedMotion();
  const copy =
    servicePagesContent.creativeContent[lang] ||
    servicePagesContent.creativeContent.en;

  return (
    <ServicePageShell>
      {/* 1. TIMELINE WORKSPACE HERO ("THE EDITING ROOM") */}
      <section className="relative bg-obsidian text-purewhite pt-28 sm:pt-32 pb-8 border-b border-charcoal overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* NLE Sequence Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-charcoal pb-4 mb-10 font-mono text-[11px] uppercase tracking-[0.25em]">
            <span className="text-signature-red font-bold flex items-center gap-2">
              <span className="w-2 h-2 bg-signature-red inline-block" />
              <span>{copy.eyebrow}</span>
            </span>
            <span className="text-ivory/45">SEQ // 04 — 25FPS REC.709</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-end">
            <div className="lg:col-span-5">
              <h1 className="uppercase tracking-tight leading-[0.88] select-none">
                <motion.span
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65 }}
                  className={`block font-extrabold text-5xl sm:text-6xl xl:text-7xl text-purewhite ${
                    isArabic ? 'font-arabic' : 'font-space'
                  }`}
                >
                  {copy.headlineLine1}
                </motion.span>
                <motion.span
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.08 }}
                  className={`block font-extrabold text-5xl sm:text-6xl xl:text-7xl text-ivory/80 ${
                    isArabic ? 'font-arabic' : 'font-space'
                  }`}
                >
                  {copy.headlineLine2}
                </motion.span>
                <motion.span
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.16 }}
                  className={`block italic font-semibold text-6xl sm:text-8xl xl:text-[6.25rem] text-signature-red pt-1 ${
                    isArabic ? 'font-arabic-serif' : 'font-cormorant'
                  }`}
                >
                  {copy.headlineLine3}
                </motion.span>
              </h1>

              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22 }}
                className="mt-8 font-inter text-base sm:text-lg text-ivory/80 leading-relaxed border-s-2 border-signature-red ps-4"
              >
                {copy.intro}
              </motion.p>
            </div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7"
            >
              <div className="bg-charcoal-dark border border-charcoal p-2">
                <div className="relative aspect-[16/10] overflow-hidden bg-obsidian">
                  <img
                    src="/services/cc-hero.jpg"
                    alt={copy.heroAlt}
                    width={1280}
                    height={800}
                    loading="eager"
                    className="w-full h-full object-cover object-center contrast-[1.06]"
                  />
                  {/* Minimal Timecode Strip Overlay */}
                  <div className="absolute bottom-0 inset-x-0 bg-obsidian/90 border-t border-charcoal px-4 py-2 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-ivory/75">
                    <span>TIMELINE // MULTI-TRACK ASSEMBLY</span>
                    <span className="text-signature-red font-bold">00:00:25:00</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. TIMECODE-INDEXED POST-PRODUCTION OFFERINGS */}
      <section className="w-full bg-charcoal-dark text-purewhite pt-6 sm:pt-8 pb-2 sm:pb-3 border-b border-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Sticky Suite Console Image */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div>
                <span className="block font-mono text-xs font-bold uppercase tracking-[0.26em] text-signature-red mb-2">
                  {copy.offeringsEyebrow}
                </span>
                <h2
                  className={`text-3xl sm:text-5xl font-bold uppercase tracking-tight leading-[0.94] text-purewhite ${
                    isArabic ? 'font-arabic' : 'font-space'
                  }`}
                >
                  {copy.offeringsTitle}
                </h2>
              </div>

              <div className="border border-charcoal bg-obsidian overflow-hidden">
                <img
                  src={copy.suiteImage}
                  alt={copy.suiteAlt}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover object-center"
                />
              </div>
            </div>

            {/* Right Timecode Track Rows */}
            <div className="lg:col-span-7 space-y-3">
              {copy.offerings.map((track, idx) => (
                <motion.div
                  key={track.tc}
                  initial={reducedMotion ? false : { opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="group bg-obsidian/75 border border-charcoal hover:border-signature-red/60 transition-colors p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-charcoal/80 mb-3">
                    <span className="font-mono text-xs text-signature-red font-bold tracking-widest">
                      [{track.tc}]
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/40 group-hover:text-ivory/75 transition-colors">
                      TRACK 0{idx + 1}
                    </span>
                  </div>
                  <h3
                    className={`text-lg sm:text-2xl font-bold uppercase tracking-tight text-purewhite group-hover:text-signature-red transition-colors mb-2 ${
                      isArabic ? 'font-arabic' : 'font-space'
                    }`}
                  >
                    {track.title}
                  </h3>
                  <p className="font-inter text-sm text-ivory/75 leading-relaxed">
                    {track.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. RELATED SERVICES & REQUIRED CTA */}
      <ServiceRelatedAndCTA relatedIds={['video-production', 'digital-marketing']} />
    </ServicePageShell>
  );
};

export default CreativeContentPage;
