import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ServicePageShell from '../components/services/ServicePageShell';
import ServiceRelatedAndCTA from '../components/services/ServiceRelatedAndCTA';
import { useLanguage } from '../context/LanguageContext';
import { SERVICE_NAV_ITEMS } from '../data/servicesData';

export const ServicesPage = () => {
  const { lang } = useLanguage();
  const isArabic = lang === 'ar';
  const reducedMotion = useReducedMotion();

  return (
    <ServicePageShell>
      {/* 1. EDITORIAL SERVICES DIRECTORY HEADER */}
      <section className="relative bg-obsidian text-purewhite pt-28 sm:pt-32 pb-10 sm:pb-14 border-b border-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="w-6 h-[1.5px] bg-signature-red" aria-hidden="true" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-signature-red">
              {isArabic ? 'التخصصات والخدمات // 01 — 06' : 'CORE CAPABILITIES // 01 — 06'}
            </span>
          </div>

          <h1
            className={`text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.9] text-purewhite ${isArabic ? 'font-arabic' : 'font-space'
              }`}
          >
            {isArabic ? 'خدمات' : 'OUR'}{' '}
            <span
              className={`italic font-semibold text-signature-red ${isArabic ? 'font-arabic-serif' : 'font-cormorant'
                }`}
            >
              {isArabic ? 'واي إس إيه.' : 'SERVICES.'}
            </span>
          </h1>

          <p className="mt-5 font-inter text-sm sm:text-base text-ivory/75 max-w-2xl leading-relaxed">
            {isArabic
              ? 'اختر أحد التخصصات الستة أدناه لاستكشاف تفاصيل الخدمة ومجالات التنفيذ.'
              : 'Select any of our six core disciplines below to explore dedicated production, broadcasting, and marketing solutions.'}
          </p>
        </div>
      </section>

      {/* 2. ALL SIX SERVICES — CLICKABLE EDITORIAL TABS */}
      <section className="w-full bg-charcoal-dark text-purewhite py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 border border-charcoal bg-obsidian/70">
            {SERVICE_NAV_ITEMS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="border-b border-charcoal md:odd:border-e"
              >
                <Link
                  to={item.path}
                  className="group p-6 sm:p-8 flex flex-col justify-between gap-6 h-full hover:bg-charcoal/40 transition-colors duration-300 relative overflow-hidden focus:outline-none focus-visible:ring-1 focus-visible:ring-signature-red"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-signature-red scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rtl:origin-right"
                  />

                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-signature-red tracking-widest">
                      {item.num}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ivory/45">
                      {isArabic ? item.conceptAr : item.conceptEn}
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-4">
                    <h2
                      className={`text-xl sm:text-2xl font-bold uppercase tracking-tight text-ivory/90 group-hover:text-purewhite transition-colors ${isArabic ? 'font-arabic' : 'font-space'
                        }`}
                    >
                      {isArabic ? item.nameAr : item.nameEn}
                    </h2>
                    <ArrowRight
                      aria-hidden="true"
                      className="w-5 h-5 text-signature-red shrink-0 transition-transform duration-300 group-hover:translate-x-1.5 rtl:rotate-180 rtl:group-hover:-translate-x-1.5"
                    />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FINAL CTA */}
      <ServiceRelatedAndCTA relatedIds={[]} />
    </ServicePageShell>
  );
};

export default ServicesPage;
