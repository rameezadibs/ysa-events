import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

export const CoreValues = ({ copy }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const { isRTL, lang } = useLanguage();
  const isArabic = lang === 'ar';

  const selectedValue = copy.items[selectedIndex] || copy.items[0];

  return (
    <section
      id="core-values"
      aria-labelledby="core-values-heading"
      className="relative w-full bg-ivory text-obsidian pt-8 sm:pt-12 pb-12 sm:pb-16 border-t border-obsidian/15 overflow-hidden selection:bg-signature-red selection:text-purewhite"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-8 sm:mb-12 max-w-3xl">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center space-x-3 rtl:space-x-reverse mb-3">
              <span className="font-space text-xs font-bold uppercase tracking-[0.28em] text-obsidian/75">
                {copy.eyebrow}
              </span>
              <span className="w-8 h-[1.5px] bg-signature-red inline-block" aria-hidden="true" />
            </div>

            <h2
              id="core-values-heading"
              className="uppercase tracking-tight leading-[0.92] text-obsidian"
            >
              <span className={`block font-space font-bold text-4xl sm:text-6xl lg:text-7xl ${isArabic ? 'font-arabic' : ''}`}>
                {copy.headingLine1}
              </span>
              <span
                className={`block font-cormorant italic font-semibold text-5xl sm:text-7xl lg:text-8xl text-signature-red pt-1 ${isArabic ? 'font-arabic-serif' : ''
                  }`}
              >
                {copy.headingLine2}
              </span>
            </h2>

            <p className="mt-4 font-inter text-sm sm:text-base text-obsidian/75 max-w-xl leading-relaxed">
              {copy.subtitle}
            </p>
          </motion.div>
        </div>

        {/* =========================================================================
            DESKTOP LAYOUT (Hidden on mobile < md):
            Two visually connected areas:
            LEFT: Interactive editorial values index (55-60%)
            RIGHT: Featured commitment panel (40-45%) on deep obsidian/charcoal
           ========================================================================= */}
        <div className="hidden md:grid md:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Values Index (58% width ~ col-span-7) */}
          <div className="md:col-span-7 flex flex-col justify-center divide-y divide-obsidian/15 border-t border-b border-obsidian/15">
            {copy.items.map((item, idx) => {
              const isSelected = selectedIndex === idx;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  aria-pressed={isSelected}
                  className={`group w-full py-5 lg:py-6 px-3 flex items-center justify-between text-left rtl:text-right transition-all duration-300 relative focus-visible:outline-2 focus-visible:outline-signature-red ${isSelected
                    ? 'bg-obsidian/[0.035] pl-6 rtl:pl-3 rtl:pr-6'
                    : 'hover:bg-obsidian/[0.02] hover:pl-4 rtl:hover:pl-3 rtl:hover:pr-4'
                    }`}
                >
                  {/* Active Red Accent Rule */}
                  <span
                    className={`absolute top-0 bottom-0 ${isRTL ? 'right-0' : 'left-0'} w-[3px] bg-signature-red transition-all duration-300 ${isSelected ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 group-hover:opacity-40 group-hover:scale-y-75'
                      }`}
                    aria-hidden="true"
                  />

                  <div className="flex items-baseline space-x-5 rtl:space-x-reverse">
                    <span
                      className={`font-mono text-xs transition-colors duration-300 ${isSelected ? 'text-signature-red font-bold' : 'text-obsidian/35'
                        }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`text-2xl lg:text-3xl xl:text-4xl font-bold uppercase tracking-tight transition-all duration-300 ${isSelected
                        ? 'text-signature-red translate-x-1 rtl:-translate-x-1'
                        : 'text-obsidian group-hover:text-obsidian/75'
                        } ${isArabic ? 'font-arabic' : 'font-space'}`}
                    >
                      {item.name}
                    </span>
                  </div>

                  {/* Active Indicator Symbol */}
                  <span
                    className={`text-xs font-mono uppercase tracking-widest transition-all duration-300 ${isSelected
                      ? 'text-signature-red opacity-100 translate-x-0'
                      : 'text-obsidian/25 opacity-0 group-hover:opacity-75 -translate-x-1 rtl:translate-x-1'
                      }`}
                  >
                    {isSelected ? '● ACTIVE' : 'SELECT'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Featured Commitment Panel (42% width ~ col-span-5) */}
          <div className="md:col-span-5">
            <div className="relative h-full min-h-[440px] lg:min-h-[480px] bg-obsidian text-purewhite p-8 sm:p-10 lg:p-12 flex flex-col justify-between overflow-hidden shadow-2xl border border-charcoal">
              {/* Subtle Oversized Typographic Watermark Background */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedValue.watermark}
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 0.045, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.45 }}
                  className="absolute -bottom-6 -right-6 lg:-bottom-10 lg:-right-10 select-none pointer-events-none font-space font-black text-7xl lg:text-8xl xl:text-9xl tracking-tighter text-purewhite whitespace-nowrap uppercase"
                  aria-hidden="true"
                >
                  {selectedValue.watermark}
                </motion.div>
              </AnimatePresence>

              {/* Minimal Framing Elements */}
              <div className="absolute top-4 right-4 w-5 h-5 border-t border-r border-ivory/20 pointer-events-none" aria-hidden="true" />
              <div className="absolute bottom-4 left-4 w-5 h-5 border-b border-l border-ivory/20 pointer-events-none" aria-hidden="true" />

              {/* Top Commitment Tag */}
              <div className="relative z-10 flex items-center justify-between border-b border-charcoal pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-signature-red font-semibold">
                  {copy.commitmentLabel}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-ivory/40">
                  0{selectedIndex + 1} // 06
                </span>
              </div>

              {/* Dynamic Expressive Typographic Statement */}
              <div className="relative z-10 my-auto py-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedValue.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-3"
                  >
                    <span className="block font-space text-xs font-bold uppercase tracking-[0.24em] text-ivory/50">
                      {selectedValue.name}
                    </span>

                    <h3 className="leading-[1.05] tracking-tight text-purewhite">
                      <span className={`block font-space font-bold text-3xl sm:text-4xl lg:text-5xl uppercase ${isArabic ? 'font-arabic' : ''}`}>
                        {selectedValue.line1}
                      </span>
                      <span
                        className={`block font-cormorant italic font-semibold text-4xl sm:text-5xl lg:text-6xl text-signature-red pt-1 ${isArabic ? 'font-arabic-serif' : ''
                          }`}
                      >
                        {selectedValue.line2}
                      </span>
                    </h3>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Decorative Technical Line */}
              <div className="relative z-10 pt-4 border-t border-charcoal flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em] text-ivory/45">
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <span className="w-1.5 h-1.5 rounded-full bg-signature-red" />
                  <span>YSA MEDIA // MANIFESTO</span>
                </div>
                <span>CORE STANDARD</span>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            MOBILE LAYOUT (Hidden on desktop md:hidden):
            Refined Accordion-Style Editorial Layout
           ========================================================================= */}
        <div className="md:hidden divide-y divide-obsidian/15 border-t border-b border-obsidian/15">
          {copy.items.map((item, idx) => {
            const isExpanded = selectedIndex === idx;

            return (
              <div key={item.id} className="py-2">
                <button
                  type="button"
                  onClick={() => setSelectedIndex(isExpanded ? -1 : idx)}
                  aria-expanded={isExpanded}
                  className="w-full py-4 px-2 flex items-center justify-between text-left rtl:text-right focus-visible:outline-2 focus-visible:outline-signature-red"
                >
                  <div className="flex items-baseline space-x-3 rtl:space-x-reverse">
                    <span
                      className={`font-mono text-xs ${isExpanded ? 'text-signature-red font-bold' : 'text-obsidian/40'
                        }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`text-xl font-bold uppercase tracking-tight ${isExpanded ? 'text-signature-red' : 'text-obsidian'
                        } ${isArabic ? 'font-arabic' : 'font-space'}`}
                    >
                      {item.name}
                    </span>
                  </div>

                  <span
                    className={`text-lg font-mono transition-transform duration-300 ${isExpanded ? 'rotate-45 text-signature-red' : 'text-obsidian/50'
                      }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      key="content"
                      initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="bg-obsidian text-purewhite p-5 my-2 border-l-2 rtl:border-l-0 rtl:border-r-2 border-signature-red space-y-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-signature-red block">
                          {copy.commitmentLabel}
                        </span>
                        <p className="font-space text-base font-bold uppercase leading-snug text-purewhite">
                          {item.line1}
                        </p>
                        <p className="font-cormorant italic text-xl font-semibold text-signature-red leading-snug">
                          {item.line2}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;

