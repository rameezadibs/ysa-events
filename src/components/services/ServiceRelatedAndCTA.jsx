import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { SERVICE_NAV_ITEMS, sharedServiceCTA } from '../../data/servicesData';

export const ServiceRelatedAndCTA = ({ relatedIds = [] }) => {
  const { lang } = useLanguage();
  const isArabic = lang === 'ar';
  const reducedMotion = useReducedMotion();
  const cta = sharedServiceCTA[lang] || sharedServiceCTA.en;

  const relatedItems = relatedIds
    .map((id) => SERVICE_NAV_ITEMS.find((item) => item.id === id))
    .filter(Boolean)
    .slice(0, 2);

  return (
    <>
      {/* Two Related Service Disciplines */}
      {relatedItems.length > 0 && (
        <section
          aria-label={cta.relatedEyebrow}
          className="relative w-full bg-charcoal-dark text-purewhite pt-4 sm:pt-6 pb-4 sm:pb-6 border-t border-charcoal"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-charcoal mb-8">
              <div>
                <div className="inline-flex items-center space-x-2.5 rtl:space-x-reverse mb-2.5">
                  <span className="w-6 h-[1.5px] bg-signature-red" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-ivory/70">
                    {cta.relatedEyebrow}
                  </span>
                </div>
                <h2
                  className={`text-3xl sm:text-4xl font-semibold text-purewhite leading-none ${
                    isArabic ? 'font-arabic-serif' : 'font-cormorant italic'
                  }`}
                >
                  {cta.relatedHeading}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-charcoal border border-charcoal bg-obsidian/70">
              {relatedItems.map((rel) => (
                <Link
                  key={rel.id}
                  to={rel.path}
                  className="group p-7 sm:p-9 flex flex-col justify-between gap-6 hover:bg-charcoal/40 transition-colors duration-300 relative overflow-hidden focus:outline-none focus-visible:ring-1 focus-visible:ring-signature-red"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-signature-red scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rtl:origin-right"
                  />

                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-signature-red tracking-widest">
                      {rel.num}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-ivory/45">
                      {isArabic ? rel.conceptAr : rel.conceptEn}
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-4">
                    <h3
                      className={`text-xl sm:text-2xl lg:text-[26px] font-bold uppercase tracking-tight text-ivory/90 group-hover:text-purewhite transition-colors ${
                        isArabic ? 'font-arabic' : 'font-space'
                      }`}
                    >
                      {isArabic ? rel.nameAr : rel.nameEn}
                    </h3>
                    <ArrowRight
                      aria-hidden="true"
                      className="w-5 h-5 text-signature-red shrink-0 transition-transform duration-300 group-hover:translate-x-1.5 rtl:rotate-180 rtl:group-hover:-translate-x-1.5"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Required Final Contact CTA — High-Contrast Ivory Editorial Statement */}
      <section className="relative w-full bg-ivory text-obsidian pt-4 sm:pt-6 pb-8 sm:pb-10 border-t border-obsidian/15 selection:bg-signature-red selection:text-purewhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8"
            >
              <div className="inline-flex items-center space-x-2.5 rtl:space-x-reverse mb-5">
                <span className="w-6 h-[1.5px] bg-signature-red" aria-hidden="true" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-signature-red">
                  {cta.eyebrow}
                </span>
              </div>

              <h2 className="uppercase tracking-tight leading-[0.9] text-obsidian">
                <span
                  className={`block font-bold text-4xl sm:text-6xl lg:text-7xl ${
                    isArabic ? 'font-arabic' : 'font-space'
                  }`}
                >
                  {cta.line1}
                </span>
                <span
                  className={`block font-bold text-4xl sm:text-6xl lg:text-7xl ${
                    isArabic ? 'font-arabic' : 'font-space'
                  }`}
                >
                  {cta.line2}{' '}
                  <span
                    className={`italic font-semibold text-signature-red ${
                      isArabic ? 'font-arabic-serif' : 'font-cormorant'
                    } text-5xl sm:text-7xl lg:text-[5.25rem]`}
                  >
                    {cta.line3}
                  </span>
                </span>
              </h2>
            </motion.div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 space-y-6 lg:border-s lg:border-obsidian/20 lg:ps-8"
            >
              <p className="font-inter text-base sm:text-lg text-obsidian/80 leading-relaxed">
                {cta.body}
              </p>

              <Link
                to="/contact"
                className="group inline-flex items-center justify-center space-x-3 rtl:space-x-reverse px-7 py-4 bg-obsidian hover:bg-signature-red text-purewhite font-space text-xs font-bold uppercase tracking-[0.2em] rounded-sm transition-colors duration-300 shadow-lg"
              >
                <span>{cta.button}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceRelatedAndCTA;
