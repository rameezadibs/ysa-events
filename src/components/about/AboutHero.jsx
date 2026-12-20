import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export const AboutHero = () => {
  const reducedMotion = useReducedMotion();

  const discover = (event) => {
    const target = document.getElementById('about-intro');
    if (!target) return;
    event.preventDefault();
    const header = document.querySelector('header');
    const top = target.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight || 80);
    window.scrollTo({ top, behavior: reducedMotion ? 'instant' : 'smooth' });
  };

  const pillars = [
    { num: '01', label: 'CREATIVE THINKING' },
    { num: '02', label: 'TECHNICAL PRECISION' },
    { num: '03', label: 'CONNECTED EXECUTION' },
  ];

  return (
    <section
      aria-labelledby="about-hero-title"
      className="relative bg-obsidian text-purewhite pt-28 sm:pt-32 pb-12 sm:pb-16 border-b border-charcoal overflow-hidden selection:bg-signature-red selection:text-purewhite"
    >
      {/* Subtle Architectural Framing Lines */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <div className="absolute top-0 bottom-0 left-6 sm:left-12 lg:left-24 w-[1px] bg-charcoal/40" />
        <div className="absolute top-0 bottom-0 right-6 sm:right-12 lg:right-24 w-[1px] bg-charcoal/40" />
        <div className="absolute -bottom-8 right-6 lg:right-16 font-space font-black text-[130px] sm:text-[200px] lg:text-[260px] leading-none text-purewhite/[0.025] tracking-tighter">
          YSA
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Metadata Bar */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex items-center justify-between border-b border-charcoal pb-4 mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2.5 font-space text-xs font-bold uppercase tracking-[0.28em] text-ivory/85">
            <span className="w-2 h-2 rounded-full bg-signature-red inline-block" />
            <span>ABOUT YSA MEDIA</span>
          </div>
          <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.24em] text-ivory/45">
            DUBAI · UNITED ARAB EMIRATES
          </span>
        </motion.div>

        {/* Main 12-Column Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left: Oversized Monumental Typography */}
          <div className="lg:col-span-8">
            <h1 id="about-hero-title" className="uppercase tracking-tight leading-[0.88] select-none">
              <motion.span
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="block font-space font-extrabold text-5xl sm:text-7xl lg:text-8xl xl:text-[6.25rem] text-purewhite"
              >
                THE MOMENT
              </motion.span>
              <motion.span
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="block font-space font-extrabold text-5xl sm:text-7xl lg:text-8xl xl:text-[6.25rem] text-ivory/85"
              >
                BEFORE THE
              </motion.span>
              <motion.span
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="block font-cormorant italic font-semibold text-6xl sm:text-8xl lg:text-9xl xl:text-[7.5rem] text-signature-red pt-1"
              >
                MOMENT.
              </motion.span>
            </h1>
          </div>

          {/* Right: Manifesto Statement, Pillars & CTA */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22 }}
            className="lg:col-span-4 space-y-6 lg:border-s lg:border-charcoal lg:ps-8"
          >
            <p className="font-inter text-base sm:text-lg text-ivory/85 leading-relaxed border-s-2 border-signature-red ps-4">
              Every unforgettable experience begins long before the spotlight turns on.
            </p>

            <div className="divide-y divide-charcoal border-y border-charcoal">
              {pillars.map((pillar) => (
                <div
                  key={pillar.num}
                  className="py-2.5 flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em]"
                >
                  <span className="text-signature-red font-bold">{pillar.num}</span>
                  <span className="text-ivory/75">{pillar.label}</span>
                </div>
              ))}
            </div>

            <a
              href="#about-intro"
              onClick={discover}
              className="group inline-flex items-center gap-3 px-6 py-3.5 bg-signature-red hover:bg-purewhite text-purewhite hover:text-obsidian font-space text-xs font-bold uppercase tracking-[0.2em] rounded-sm transition-colors duration-300"
            >
              <span>DISCOVER OUR STORY</span>
              <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
