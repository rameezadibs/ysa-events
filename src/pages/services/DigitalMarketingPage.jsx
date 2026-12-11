import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import ServicePageShell from '../../components/services/ServicePageShell';
import ServiceRelatedAndCTA from '../../components/services/ServiceRelatedAndCTA';
import { useLanguage } from '../../context/LanguageContext';
import { servicePagesContent } from '../../data/servicesData';

export const DigitalMarketingPage = () => {
  const { lang } = useLanguage();
  const isArabic = lang === 'ar';
  const reducedMotion = useReducedMotion();
  const [activeOffering, setActiveOffering] = useState(0);
  const copy =
    servicePagesContent.digitalMarketing[lang] ||
    servicePagesContent.digitalMarketing.en;

  return (
    <ServicePageShell>
      {/* 1. HIGH-CONTRAST WARM IVORY HERO ("THE ATTENTION ECONOMY") */}
      <section className="relative bg-ivory text-obsidian pt-28 sm:pt-32 pb-14 lg:pb-20 border-b border-obsidian/15 overflow-hidden selection:bg-signature-red selection:text-purewhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between border-b border-obsidian/15 pb-4 mb-10">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-6 h-[1.5px] bg-signature-red" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-signature-red">
                {copy.eyebrow}
              </span>
            </div>
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-obsidian/50">
              DIGITAL // CAMPAIGNS &amp; CONTENT
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-7">
              <h1 className="uppercase tracking-tight leading-[0.88] select-none">
                <motion.span
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65 }}
                  className={`block font-extrabold text-4xl sm:text-6xl xl:text-7xl text-obsidian ${
                    isArabic ? 'font-arabic' : 'font-space'
                  }`}
                >
                  {copy.headlineLine1}
                </motion.span>
                <motion.span
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.08 }}
                  className={`block font-extrabold text-4xl sm:text-6xl xl:text-7xl text-obsidian ${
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
                className="mt-7 font-inter text-base sm:text-lg text-obsidian/80 leading-relaxed max-w-xl border-s-2 border-signature-red ps-4"
              >
                {copy.intro}
              </motion.p>
            </div>

            {/* Diagonal Editorial Campaign Visual */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div
                className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian shadow-2xl border border-obsidian/15"
                style={{ clipPath: 'polygon(8% 0, 100% 0, 92% 100%, 0 100%)' }}
              >
                <img
                  src="/services/dm-hero.jpg"
                  alt={copy.heroAlt}
                  width={1200}
                  height={800}
                  loading="eager"
                  className="w-full h-full object-cover object-center contrast-[1.04]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. KINETIC TYPOGRAPHIC BAND (NO CLICHE SOCIAL ICONS) */}
      <div
        aria-hidden="true"
        className="w-full bg-signature-red text-purewhite py-3.5 overflow-hidden border-y border-obsidian"
      >
        <div className="flex whitespace-nowrap">
          <motion.div
            animate={reducedMotion ? undefined : { x: ['0%', '-50%'] }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="flex items-center gap-8 font-space text-xs sm:text-sm font-bold uppercase tracking-[0.28em]"
          >
            {[...copy.marqueeWords, ...copy.marqueeWords].map((word, i) => (
              <span key={i} className="inline-flex items-center gap-8">
                <span>{word}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-purewhite/80" />
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* 3. INTERACTIVE CAMPAIGN OFFERINGS & LAYERED IMAGERY */}
      <section className="w-full bg-obsidian text-purewhite pt-8 sm:pt-12 pb-12 sm:pb-16 border-b border-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="block font-mono text-xs font-bold uppercase tracking-[0.26em] text-signature-red mb-2">
              {copy.offeringsEyebrow}
            </span>
            <h2
              className={`text-3xl sm:text-5xl font-bold uppercase tracking-tight text-purewhite ${
                isArabic ? 'font-arabic' : 'font-space'
              }`}
            >
              {copy.offeringsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Interactive Index List */}
            <div className="lg:col-span-7 divide-y divide-charcoal border-y border-charcoal">
              {copy.offerings.map((item, idx) => {
                const isSelected = activeOffering === idx;
                return (
                  <button
                    key={item.index}
                    type="button"
                    onClick={() => setActiveOffering(idx)}
                    onMouseEnter={() => setActiveOffering(idx)}
                    aria-expanded={isSelected}
                    className={`w-full py-6 px-4 text-start transition-colors duration-300 relative focus:outline-none focus-visible:ring-1 focus-visible:ring-signature-red ${
                      isSelected ? 'bg-charcoal/50' : 'hover:bg-charcoal/25'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 bottom-0 start-0 w-[3px] bg-signature-red transition-opacity duration-300 ${
                        isSelected ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs font-bold text-signature-red">
                          {item.index}
                        </span>
                        <h3
                          className={`text-xl sm:text-2xl font-bold uppercase tracking-tight transition-colors ${
                            isArabic ? 'font-arabic' : 'font-space'
                          } ${isSelected ? 'text-purewhite' : 'text-ivory/80'}`}
                        >
                          {item.title}
                        </h3>
                      </div>
                      <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/45">
                        {item.pillar}
                      </span>
                    </div>

                    <p
                      className={`mt-3 ps-9 font-inter text-sm leading-relaxed transition-colors ${
                        isSelected ? 'text-ivory/90' : 'text-ivory/55'
                      }`}
                    >
                      {item.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Layered Editorial Campaign Photography */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative">
                <div className="border border-charcoal bg-charcoal-dark overflow-hidden">
                  <img
                    src={copy.strategyImage}
                    alt={copy.strategyAlt}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover object-center"
                  />
                </div>
                <div className="relative -mt-12 ms-8 sm:ms-12 border-2 border-obsidian shadow-2xl overflow-hidden bg-charcoal-dark max-w-[82%]">
                  <img
                    src={copy.workspaceImage}
                    alt={copy.workspaceAlt}
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. METHODOLOGY TRIPTYCH */}
      <section className="w-full bg-charcoal-dark text-purewhite pt-10 sm:pt-14 pb-8 sm:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-charcoal items-end">
            <div className="lg:col-span-6">
              <span className="block font-mono text-xs uppercase tracking-[0.26em] text-signature-red mb-2">
                {copy.editorialFeatureEyebrow}
              </span>
              <h2
                className={`text-3xl sm:text-5xl font-bold uppercase tracking-tight text-purewhite ${
                  isArabic ? 'font-arabic' : 'font-space'
                }`}
              >
                {copy.editorialFeatureTitle}
              </h2>
            </div>
            <p className="lg:col-span-6 font-inter text-sm sm:text-base text-ivory/75 leading-relaxed">
              {copy.editorialFeatureBody}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-charcoal pt-8">
            {copy.editorialPillars.map((p, i) => (
              <div key={p.label} className="py-6 md:py-2 md:px-6 first:ps-0 last:pe-0">
                <span className="font-mono text-xs font-bold text-signature-red">
                  0{i + 1} // {p.label}
                </span>
                <p className="mt-3 font-inter text-sm text-ivory/80 leading-relaxed">
                  {p.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RELATED SERVICES & REQUIRED CTA */}
      <ServiceRelatedAndCTA relatedIds={['creative-content', 'brand-promotions']} />
    </ServicePageShell>
  );
};

export default DigitalMarketingPage;
