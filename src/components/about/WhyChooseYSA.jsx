import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

const CapabilityRow = ({
  item,
  index,
  isActive,
  isLocked,
  side,
  isArabic,
  reducedMotion,
  onSelect,
  onHover,
}) => {
  const numLabel = String(index + 1).padStart(2, '0');
  const isFirstCol = side === 'left';

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(index)}
      onMouseEnter={() => onHover(index)}
      onFocus={() => onHover(index)}
      aria-pressed={isLocked}
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative w-full py-5 xl:py-6 px-3.5 flex items-center justify-between gap-4 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-signature-red ${
        isFirstCol ? 'flex-row text-start' : 'flex-row-reverse text-end'
      } ${isActive ? 'bg-charcoal/55' : 'hover:bg-charcoal/30'}`}
    >
      {/* Active edge bar on the inner edge facing the central viewport */}
      <span
        aria-hidden="true"
        className={`absolute top-0 bottom-0 w-[2.5px] bg-signature-red transition-all duration-300 ${
          isFirstCol ? 'end-0' : 'start-0'
        } ${isActive ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 group-hover:opacity-45 group-hover:scale-y-75'}`}
      />

      {/* Index + Capability Heading */}
      <div className="flex items-baseline gap-3.5 min-w-0">
        <span
          className={`font-mono text-[11px] tracking-widest shrink-0 transition-colors duration-300 ${
            isActive ? 'text-signature-red font-bold' : 'text-ivory/35 group-hover:text-ivory/60'
          }`}
        >
          {numLabel}
        </span>

        <span
          className={`text-sm lg:text-[15px] xl:text-base font-bold uppercase tracking-[0.06em] leading-snug transition-all duration-300 ${
            isArabic ? 'font-arabic tracking-normal' : 'font-space'
          } ${
            isActive
              ? 'text-purewhite'
              : 'text-ivory/75 group-hover:text-purewhite'
          }`}
        >
          {item.title}
        </span>
        <span className="sr-only"> — {item.statement}</span>
      </div>

      {/* Minimal red rule / indicator bridging toward center */}
      <div
        className={`flex items-center gap-2 shrink-0 ${isFirstCol ? 'flex-row' : 'flex-row-reverse'}`}
        aria-hidden="true"
      >
        <span
          className={`h-[1.5px] bg-signature-red transition-all duration-300 ${
            isActive ? 'w-7 opacity-100' : 'w-0 opacity-0 group-hover:w-4 group-hover:opacity-60'
          }`}
        />
        <span
          className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
            isActive ? 'bg-signature-red' : 'bg-ivory/20 group-hover:bg-ivory/50'
          }`}
        />
      </div>
    </motion.button>
  );
};

export const WhyChooseYSA = ({ copy }) => {
  const [lockedIndex, setLockedIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const reducedMotion = useReducedMotion();
  const { isRTL, lang } = useLanguage();
  const isArabic = lang === 'ar';

  if (!copy || !copy.items?.length) return null;

  const items = copy.items;
  const activeIndex = hoveredIndex !== null ? hoveredIndex : lockedIndex;
  const activeItem = items[activeIndex] || items[0];

  const leftItems = items.slice(0, 4);
  const rightItems = items.slice(4, 8);

  const isLeftActive = activeIndex < 4;
  const slotRowIndex = activeIndex % 4;
  // Center of each quarter row (12.5%, 37.5%, 62.5%, 87.5%)
  const markerTopPercent = slotRowIndex * 25 + 12.5;

  return (
    <section
      id="why-choose-ysa"
      aria-labelledby="why-choose-heading"
      className="relative w-full bg-obsidian text-purewhite pt-8 sm:pt-12 pb-12 sm:pb-16 border-t border-charcoal overflow-hidden selection:bg-signature-red selection:text-purewhite"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Section Introduction */}
        <div className="mb-8 sm:mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-charcoal">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center space-x-3 rtl:space-x-reverse mb-3">
              <span className="font-space text-xs font-bold uppercase tracking-[0.28em] text-ivory/80">
                {copy.eyebrow}
              </span>
              <motion.span
                aria-hidden="true"
                initial={reducedMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="w-8 h-[1.5px] bg-signature-red inline-block origin-left rtl:origin-right"
              />
            </div>

            <h2
              id="why-choose-heading"
              className="uppercase tracking-tight leading-[0.9] text-purewhite"
            >
              <span
                className={`block font-space font-bold text-4xl sm:text-5xl lg:text-6xl ${
                  isArabic ? 'font-arabic' : ''
                }`}
              >
                {copy.headingLine1}
              </span>
              <span
                className={`block font-cormorant italic font-semibold text-5xl sm:text-6xl lg:text-7xl text-signature-red pt-0.5 ${
                  isArabic ? 'font-arabic-serif' : ''
                }`}
              >
                {copy.headingLine2}
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-inter text-sm sm:text-base text-ivory/75 max-w-md leading-relaxed"
          >
            {copy.subtitle}
          </motion.p>
        </div>

        {/* =====================================================================
            DESKTOP: 3-PART EDITORIAL CAPABILITY BOARD (35% / 30% / 35%)
           ===================================================================== */}
        <div
          onMouseLeave={() => setHoveredIndex(null)}
          className="hidden lg:grid lg:grid-cols-[35fr_30fr_35fr] items-center gap-4 xl:gap-6"
        >
          {/* LEFT INDEX (01 - 04) */}
          <div className="flex flex-col divide-y divide-charcoal border-y border-charcoal">
            {leftItems.map((item, idx) => (
              <CapabilityRow
                key={item.id}
                item={item}
                index={idx}
                isActive={activeIndex === idx}
                isLocked={lockedIndex === idx}
                side="left"
                isArabic={isArabic}
                reducedMotion={reducedMotion}
                onSelect={setLockedIndex}
                onHover={setHoveredIndex}
              />
            ))}
          </div>

          {/* CENTER FEATURED VIEWPORT + SIGNATURE TRACK MARKERS */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative px-3 xl:px-4 self-stretch flex flex-col justify-center"
          >
            {/* Start Precision Connecting Rail (points toward first index column 01-04) */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-3 bottom-3 start-0 w-[1px] bg-charcoal pointer-events-none"
            >
              <motion.div
                animate={{
                  top: `${markerTopPercent}%`,
                  opacity: isLeftActive ? 1 : 0.15,
                  scaleX: isLeftActive ? 1 : 0.4,
                }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 320, damping: 30 }
                }
                className="absolute -start-[2px] -translate-y-1/2 flex items-center"
              >
                <span className="w-[4px] h-5 bg-signature-red block" />
                <span className="w-2.5 h-[1.5px] bg-signature-red block" />
              </motion.div>
            </div>

            {/* End Precision Connecting Rail (points toward second index column 05-08) */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-3 bottom-3 end-0 w-[1px] bg-charcoal pointer-events-none"
            >
              <motion.div
                animate={{
                  top: `${markerTopPercent}%`,
                  opacity: !isLeftActive ? 1 : 0.15,
                  scaleX: !isLeftActive ? 1 : 0.4,
                }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 320, damping: 30 }
                }
                className="absolute -end-[2px] -translate-y-1/2 flex items-center flex-row-reverse"
              >
                <span className="w-[4px] h-5 bg-signature-red block" />
                <span className="w-2.5 h-[1.5px] bg-signature-red block" />
              </motion.div>
            </div>

            {/* Framed Dynamic Description Panel (No Photographs) */}
            <div className="relative bg-charcoal-dark border border-charcoal overflow-hidden">
              {/* Subtle precision corner brackets */}
              <span aria-hidden="true" className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-purewhite/25 z-10 pointer-events-none" />
              <span aria-hidden="true" className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-purewhite/25 z-10 pointer-events-none" />
              <span aria-hidden="true" className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-purewhite/25 z-10 pointer-events-none" />
              <span aria-hidden="true" className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-purewhite/25 z-10 pointer-events-none" />

              {/* Integrated Charcoal Statement Panel */}
              <div className="relative bg-charcoal-dark px-6 py-8 min-h-[160px] flex flex-col justify-center">
                {/* Active thin red indicator rule */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2px] bg-charcoal overflow-hidden"
                >
                  <motion.div
                    key={activeItem.id}
                    initial={reducedMotion ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full bg-signature-red origin-left rtl:origin-right"
                  />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    aria-live="polite"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`text-[11px] font-bold uppercase tracking-[0.22em] text-signature-red ${
                          isArabic ? 'font-arabic tracking-normal' : 'font-space'
                        }`}
                      >
                        {activeItem.title}
                      </span>
                      <span className="font-mono text-[10px] tracking-widest text-ivory/45 shrink-0">
                        {String(activeIndex + 1).padStart(2, '0')} / 08
                      </span>
                    </div>

                    <p className="font-inter text-sm xl:text-[15px] text-purewhite/95 leading-relaxed">
                      {activeItem.statement}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* RIGHT INDEX (05 - 08) */}
          <div className="flex flex-col divide-y divide-charcoal border-y border-charcoal">
            {rightItems.map((item, idx) => {
              const globalIndex = idx + 4;
              return (
                <CapabilityRow
                  key={item.id}
                  item={item}
                  index={globalIndex}
                  isActive={activeIndex === globalIndex}
                  isLocked={lockedIndex === globalIndex}
                  side="right"
                  isArabic={isArabic}
                  reducedMotion={reducedMotion}
                  onSelect={setLockedIndex}
                  onHover={setHoveredIndex}
                />
              );
            })}
          </div>
        </div>

        {/* =====================================================================
            MOBILE EXPERIENCE (< lg):
            Accessible Single-Open Accordion List
           ===================================================================== */}
        <div className="lg:hidden">
          {/* Interactive Accordion Capability List */}
          <div className="divide-y divide-charcoal border-y border-charcoal">
            {items.map((item, idx) => {
              const isOpen = lockedIndex === idx;
              const panelId = `why-choose-panel-${item.id}`;

              return (
                <div key={item.id} className="relative">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setLockedIndex(idx)}
                    className={`w-full py-4 px-3 flex items-center justify-between gap-4 text-left rtl:text-right transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signature-red ${
                      isOpen ? 'bg-charcoal/55' : 'hover:bg-charcoal/25'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 bottom-0 ${
                        isRTL ? 'right-0' : 'left-0'
                      } w-[2.5px] bg-signature-red transition-opacity duration-200 ${
                        isOpen ? 'opacity-100' : 'opacity-0'
                      }`}
                    />

                    <div className="flex items-baseline gap-3 min-w-0">
                      <span
                        className={`font-mono text-[11px] shrink-0 ${
                          isOpen ? 'text-signature-red font-bold' : 'text-ivory/40'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`text-sm sm:text-base font-bold uppercase tracking-[0.06em] ${
                          isArabic ? 'font-arabic tracking-normal' : 'font-space'
                        } ${isOpen ? 'text-purewhite' : 'text-ivory/80'}`}
                      >
                        {item.title}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`font-mono text-sm shrink-0 transition-colors ${
                        isOpen ? 'text-signature-red' : 'text-ivory/45'
                      }`}
                    >
                      {isOpen ? '—' : '+'}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden bg-charcoal/35"
                      >
                        <div className="px-4 pb-4 pt-1 pl-9 rtl:pl-4 rtl:pr-9">
                          <div className="w-6 h-[1.5px] bg-signature-red mb-2.5" aria-hidden="true" />
                          <p className="font-inter text-sm text-ivory/90 leading-relaxed">
                            {item.statement}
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
      </div>
    </section>
  );
};

export default WhyChooseYSA;
