import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import ServicePageShell from '../../components/services/ServicePageShell';
import ServiceRelatedAndCTA from '../../components/services/ServiceRelatedAndCTA';
import { useLanguage } from '../../context/LanguageContext';
import { servicePagesContent } from '../../data/servicesData';

export const BrandPromotionsPage = () => {
  const { lang } = useLanguage();
  const isArabic = lang === 'ar';
  const reducedMotion = useReducedMotion();
  const copy =
    servicePagesContent.brandPromotions[lang] ||
    servicePagesContent.brandPromotions.en;

  return (
    <ServicePageShell>
      {/* 1. LUXURY CAMPAIGN ARCHITECTURAL HERO ("THE BRAND SPOTLIGHT") */}
      <section className="relative bg-obsidian text-purewhite pt-24 sm:pt-28 pb-2 lg:pb-3 border-b border-charcoal overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between border-b border-charcoal pb-4 mb-10 font-mono text-xs uppercase tracking-[0.26em]">
            <span className="text-signature-red font-bold">{copy.eyebrow}</span>
            <span className="text-ivory/45 hidden sm:inline">CAMPAIGNS · SPONSORSHIPS · PROFILES</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="p-2 border border-ivory/20 bg-charcoal-dark shadow-2xl">
                <div className="aspect-[16/10] overflow-hidden bg-obsidian">
                  <img
                    src="/services/bp-hero.jpg"
                    alt={copy.heroAlt}
                    width={1440}
                    height={810}
                    loading="eager"
                    className="w-full h-full object-cover object-center contrast-[1.06]"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 lg:ps-6">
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
                transition={{ duration: 0.65, delay: 0.24 }}
                className="mt-8 font-inter text-base sm:text-lg text-ivory/85 leading-relaxed border-s-2 border-signature-red ps-4"
              >
                {copy.intro}
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ROMAN-NUMERAL EDITORIAL LOOKBOOK INDEX (5 PILLARS) */}
      <section className="w-full bg-ivory text-obsidian pt-2 sm:pt-3 pb-2 sm:pb-3 border-b border-obsidian/15 selection:bg-signature-red selection:text-purewhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 border-b border-obsidian/20 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="block font-mono text-xs font-bold uppercase tracking-[0.26em] text-signature-red mb-2">
                {copy.offeringsEyebrow}
              </span>
              <h2
                className={`text-3xl sm:text-5xl font-bold uppercase tracking-tight text-obsidian ${
                  isArabic ? 'font-arabic' : 'font-space'
                }`}
              >
                {copy.offeringsTitle}
              </h2>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-obsidian/50">
              BESPOKE BRAND CAMPAIGNS
            </span>
          </div>

          <div className="divide-y divide-obsidian/15 border-b border-obsidian/15">
            {copy.offerings.map((item, idx) => (
              <motion.article
                key={item.num}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-baseline group"
              >
                <div className="lg:col-span-2">
                  <span className="font-cormorant italic text-3xl sm:text-4xl font-semibold text-signature-red">
                    {item.num}.
                  </span>
                </div>
                <div className="lg:col-span-4">
                  <h3
                    className={`text-2xl sm:text-3xl font-bold uppercase tracking-tight text-obsidian group-hover:text-signature-red transition-colors ${
                      isArabic ? 'font-arabic' : 'font-space'
                    }`}
                  >
                    {item.title}
                  </h3>
                </div>
                <div className="lg:col-span-6">
                  <p className="font-inter text-sm sm:text-base text-obsidian/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CAMPAIGN SPOTLIGHT EDITORIAL DIPTYCH */}
      <section className="w-full bg-obsidian text-purewhite pt-2 sm:pt-3 pb-8 sm:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="w-6 h-[1.5px] bg-signature-red" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-signature-red">
                  {copy.spotlightEyebrow}
                </span>
              </div>
              <h2
                className={`text-3xl sm:text-5xl font-bold uppercase tracking-tight leading-[0.95] text-purewhite ${
                  isArabic ? 'font-arabic' : 'font-space'
                }`}
              >
                {copy.spotlightTitle}
              </h2>
            </div>

            <p className="lg:col-span-5 font-inter text-sm sm:text-base text-ivory/75 leading-relaxed">
              {copy.spotlightBody}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {copy.spotlightImages.map((img, i) => (
              <motion.figure
                key={img.label}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`bg-charcoal-dark border border-charcoal overflow-hidden ${
                  i === 0 ? 'md:col-span-7' : 'md:col-span-5 md:mt-10'
                }`}
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={img.image}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <figcaption className="p-4 border-t border-charcoal flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-signature-red">
                    {img.label}
                  </span>
                  <span className="font-inter text-xs text-ivory/70">{img.caption}</span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4. RELATED SERVICES & REQUIRED CTA */}
      <ServiceRelatedAndCTA relatedIds={['television-advertising', 'digital-marketing']} />
    </ServicePageShell>
  );
};

export default BrandPromotionsPage;
