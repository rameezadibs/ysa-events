import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Tv, Check } from 'lucide-react';
import ServicePageShell from '../../components/services/ServicePageShell';
import ServiceRelatedAndCTA from '../../components/services/ServiceRelatedAndCTA';
import { useLanguage } from '../../context/LanguageContext';
import { servicePagesContent } from '../../data/servicesData';

export const TelevisionAdvertisingPage = () => {
  const { lang } = useLanguage();
  const isArabic = lang === 'ar';
  const reducedMotion = useReducedMotion();
  const copy =
    servicePagesContent.televisionAdvertising[lang] ||
    servicePagesContent.televisionAdvertising.en;

  return (
    <ServicePageShell>
      {/* 1. SPLIT BROADCAST STUDIO HERO ("ON AIR") */}
      <section className="relative bg-obsidian text-purewhite pt-28 sm:pt-32 pb-14 lg:pb-20 border-b border-charcoal overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Broadcast Typography */}
            <div className="lg:col-span-6 relative z-10">
              <div className="inline-flex items-center gap-3 px-3 py-1.5 border border-signature-red/60 bg-signature-red/10 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signature-red opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-signature-red" />
                </span>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-purewhite">
                  {copy.eyebrow}
                </span>
              </div>

              <h1 className="uppercase tracking-tight leading-[0.88] select-none">
                <motion.span
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65 }}
                  className={`block font-extrabold text-4xl sm:text-6xl xl:text-7xl text-purewhite ${
                    isArabic ? 'font-arabic' : 'font-space'
                  }`}
                >
                  {copy.headlineLine1}
                </motion.span>
                <motion.span
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.08 }}
                  className={`block font-extrabold text-4xl sm:text-6xl xl:text-7xl text-ivory/80 ${
                    isArabic ? 'font-arabic' : 'font-space'
                  }`}
                >
                  {copy.headlineLine2}
                </motion.span>
                <motion.span
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.16 }}
                  className={`block italic font-semibold text-5xl sm:text-7xl xl:text-[5.25rem] text-signature-red pt-1 ${
                    isArabic ? 'font-arabic-serif' : 'font-cormorant'
                  }`}
                >
                  {copy.headlineLine3}
                </motion.span>
              </h1>

              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24 }}
                className="mt-7 font-inter text-base sm:text-lg text-ivory/80 leading-relaxed max-w-xl border-s-2 border-signature-red ps-4"
              >
                {copy.intro}
              </motion.p>
            </div>

            {/* Right Framed Television Studio Set */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative bg-charcoal-dark p-2.5 border border-charcoal shadow-2xl">
                <div className="relative aspect-[16/10] overflow-hidden bg-obsidian">
                  <img
                    src="/services/tv-hero.jpg"
                    alt={copy.heroAlt}
                    width={1280}
                    height={720}
                    loading="eager"
                    className="w-full h-full object-cover object-center contrast-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-3 start-3 flex items-center gap-2 bg-obsidian/85 border border-charcoal px-3 py-1">
                    <Tv className="w-3.5 h-3.5 text-signature-red" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ivory">
                      {copy.heroTag}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. BROADCAST PROGRAMME RUN-SHEET OFFERINGS (LIGHT IVORY CONTRAST) */}
      <section className="w-full bg-ivory text-obsidian pt-8 sm:pt-12 pb-8 sm:pb-10 border-b border-obsidian/15 selection:bg-signature-red selection:text-purewhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="w-6 h-[1.5px] bg-signature-red" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-signature-red">
                  {copy.offeringsEyebrow}
                </span>
              </div>
              <h2
                className={`text-3xl sm:text-5xl font-bold uppercase tracking-tight leading-[0.95] text-obsidian ${
                  isArabic ? 'font-arabic' : 'font-space'
                }`}
              >
                {copy.offeringsTitle}
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-obsidian/15 border-y border-obsidian/15">
              {copy.offerings.map((item, idx) => (
                <motion.div
                  key={item.num}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline group"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-4">
                    <span className="font-mono text-xs font-bold text-signature-red">
                      {item.num}
                    </span>
                    <h3
                      className={`text-lg sm:text-xl font-bold uppercase tracking-tight text-obsidian group-hover:text-signature-red transition-colors ${
                        isArabic ? 'font-arabic' : 'font-space'
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-7 font-inter text-sm sm:text-base text-obsidian/75 leading-relaxed">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. DISTINCTIVE KAY2 TV TELEVISION PARTNERSHIP SHOWCASE */}
      <section className="relative w-full bg-obsidian text-purewhite pt-8 sm:pt-12 pb-8 sm:pb-10 border-b border-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-6 h-[1.5px] bg-signature-red" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-signature-red">
                  {copy.partnerEyebrow}
                </span>
              </div>

              <h2 className="uppercase tracking-tight leading-[0.92]">
                <span
                  className={`block font-bold text-3xl sm:text-5xl text-purewhite ${
                    isArabic ? 'font-arabic' : 'font-space'
                  }`}
                >
                  {copy.partnerHeading}
                </span>
                <span
                  className={`block italic font-semibold text-4xl sm:text-6xl text-signature-red pt-1 ${
                    isArabic ? 'font-arabic-serif' : 'font-cormorant'
                  }`}
                >
                  {copy.partnerHighlight}
                </span>
              </h2>

              <div className="space-y-4 font-inter text-sm sm:text-base text-ivory/80 leading-relaxed">
                {copy.partnerParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <ul className="pt-4 border-t border-charcoal grid grid-cols-1 sm:grid-cols-2 gap-3">
                {copy.partnerPillars.map((pillar) => (
                  <li key={pillar} className="flex items-center gap-2.5 font-space text-xs uppercase tracking-wider text-purewhite">
                    <span className="w-5 h-5 border border-signature-red/70 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-signature-red" />
                    </span>
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Paired Broadcast Studio & Master Gallery Visuals */}
            <div className="lg:col-span-6 space-y-5">
              {copy.partnerImages.map((img, i) => (
                <motion.figure
                  key={img.caption}
                  initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="bg-charcoal-dark border border-charcoal overflow-hidden"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="px-4 py-2.5 border-t border-charcoal flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-ivory/65">
                    <span>{img.caption}</span>
                    <span className="text-signature-red">KAY2 TV</span>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. RELATED SERVICES & REQUIRED CTA */}
      <ServiceRelatedAndCTA relatedIds={['brand-promotions', 'video-production']} />
    </ServicePageShell>
  );
};

export default TelevisionAdvertisingPage;
