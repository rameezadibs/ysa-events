import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const EXPERTISE_ITEMS = [
  {
    id: 'video-production',
    titleEn: 'Video Production',
    titleAr: 'إنتاج الفيديو',
    image: '/expertise/video-production.jpg',
    altEn: 'Professional cinematographer operating a cinema camera with studio lighting on set',
    altAr: 'مصور سينمائي محترف يدير كاميرا سينمائية مع إضاءة استوديو في موقع التصوير',
    objectPosition: 'center 35%',
    layout: 'text-left',
  },
  {
    id: 'tv-advertising',
    titleEn: 'TV Advertising',
    titleAr: 'الإعلانات التلفزيونية',
    image: '/expertise/tv-advertising.jpg',
    altEn: 'Commercial television advertisement shoot with cinema camera operators and controlled studio lighting',
    altAr: 'تصوير إعلان تلفزيوني تجاري مع طاقم الكاميرات وإضاءة استوديو احترافية',
    objectPosition: 'center 40%',
    layout: 'image-left',
  },
  {
    id: 'digital-marketing',
    titleEn: 'Digital Marketing',
    titleAr: 'التسويق الرقمي',
    image: '/expertise/digital-marketing.jpg',
    altEn: 'Creative digital marketing specialist reviewing campaign visuals on studio monitors',
    altAr: 'متخصص تسويق رقمي يراجع مرئيات الحملات الإبداعية على شاشات الاستوديو',
    objectPosition: 'center 35%',
    layout: 'text-left',
  },
];

export const CoreExpertise = () => {
  const { lang, isRTL } = useLanguage();
  const reducedMotion = useReducedMotion();
  const isArabic = lang === 'ar';

  return (
    <section
      aria-labelledby="core-expertise-heading"
      className="relative w-full bg-ivory text-obsidian py-20 sm:py-28 border-b border-obsidian/15 overflow-x-clip selection:bg-signature-red selection:text-purewhite"
    >
      {/* Section Heading */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14 sm:mb-20">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center space-x-3 rtl:space-x-reverse mb-4">
            <span className="font-space text-[11px] sm:text-xs font-bold uppercase tracking-[0.28em] text-obsidian/80">
              {isArabic ? 'خبراتنا الأساسية' : 'OUR CORE EXPERTISE'}
            </span>
            <span className="w-9 h-[1.5px] bg-signature-red inline-block" aria-hidden="true" />
          </div>

          <h2
            id="core-expertise-heading"
            className={`text-5xl sm:text-6xl lg:text-7xl xl:text-[5rem] font-semibold tracking-tight leading-[0.95] text-obsidian ${
              isArabic ? 'font-arabic-serif' : 'font-cormorant italic'
            }`}
          >
            {isArabic ? 'خبراتنا الأساسية' : 'Our Core Expertise'}
          </h2>
        </motion.div>
      </div>

      {/* Three Alternating Editorial Image Strips */}
      <div className="max-w-[1440px] mx-auto space-y-12 sm:space-y-14 lg:space-y-16">
        {EXPERTISE_ITEMS.map((item, idx) => {
          const isImageLeft = item.layout === 'image-left';
          const title = isArabic ? item.titleAr : item.titleEn;
          const alt = isArabic ? item.altAr : item.altEn;

          // Row 1 & 3: angled edge on left; Row 2: angled edge on right
          const diagonalClass = isImageLeft
            ? 'md:[clip-path:polygon(0_0,100%_0,92%_100%,0_100%)]'
            : 'md:[clip-path:polygon(8%_0,100%_0,100%_100%,0_100%)]';

          return (
            <motion.article
              key={item.id}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group grid grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-0"
            >
              {/* Typography Block */}
              <div
                className={`md:col-span-5 lg:col-span-4 px-4 sm:px-6 lg:px-12 ${
                  isImageLeft
                    ? 'md:order-2 md:pl-8 lg:pl-14 rtl:md:pl-6 rtl:md:pr-14'
                    : 'md:order-1 md:pr-8 lg:pr-12 rtl:md:pr-6 rtl:md:pl-12'
                }`}
              >
                <div className="inline-block">
                  <h3
                    className={`text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-obsidian leading-[1.05] transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 ${
                      isArabic ? 'font-arabic' : 'font-space'
                    }`}
                  >
                    {title}
                  </h3>
                  <div
                    aria-hidden="true"
                    className="mt-3.5 h-[2px] w-16 bg-signature-red transition-all duration-500 ease-out group-hover:w-28"
                  />
                </div>
              </div>

              {/* Wide Shallow Cinematic Photograph with Diagonal Crop */}
              <div
                className={`md:col-span-7 lg:col-span-8 px-4 sm:px-6 md:px-0 ${
                  isImageLeft ? 'md:order-1' : 'md:order-2'
                }`}
              >
                <div
                  className={`relative w-full h-56 sm:h-64 lg:h-[260px] xl:h-[290px] overflow-hidden bg-obsidian ${diagonalClass}`}
                >
                  <img
                    src={item.image}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: item.objectPosition }}
                    className="w-full h-full object-cover filter contrast-[1.03] brightness-[0.98] transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:brightness-105"
                  />
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};

export default CoreExpertise;
