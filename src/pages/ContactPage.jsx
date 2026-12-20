import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Send, CheckCircle2, MapPin, Globe, Tv, Mail, Phone } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AiChatbot from '../components/AiChatbot';
import LiveStreamModal from '../components/LiveStreamModal';
import { useLanguage } from '../context/LanguageContext';
import { contactTranslations } from '../data/contactContent';
import { contactConfig } from '../data/contactConfig';
import { SERVICE_NAV_ITEMS } from '../data/servicesData';

export const ContactPage = () => {
  const { lang, isRTL } = useLanguage();
  const isArabic = lang === 'ar';
  const reducedMotion = useReducedMotion();
  const [liveStreamOpen, setLiveStreamOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Video Production & Professional Filming',
    message: '',
  });

  const c = contactTranslations[lang] || contactTranslations.en;

  useEffect(() => {
    const prevTitle = document.title;
    document.title = c.seo.title;

    const setMeta = (attr, key, value) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      const created = !el;
      const prevValue = el ? el.getAttribute('content') : null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
      return () => {
        if (created) {
          el.remove();
        } else if (prevValue !== null) {
          el.setAttribute('content', prevValue);
        }
      };
    };

    const cleanupDesc = setMeta('name', 'description', c.seo.description);
    const cleanupOgTitle = setMeta('property', 'og:title', c.seo.title);
    const cleanupOgDesc = setMeta('property', 'og:description', c.seo.description);
    const cleanupOgUrl = setMeta('property', 'og:url', `${contactConfig.domain}/contact`);

    return () => {
      document.title = prevTitle;
      cleanupDesc();
      cleanupOgTitle();
      cleanupOgDesc();
      cleanupOgUrl();
    };
  }, [c.seo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className={`min-h-screen bg-obsidian text-purewhite selection:bg-signature-red selection:text-purewhite overflow-x-clip ${
        isRTL ? 'font-arabic' : ''
      }`}
    >
      <Navbar onOpenLiveModal={() => setLiveStreamOpen(true)} />

      {/* SINGLE CONTACT SECTION WITH CONTACT FORM */}
      <main>
        <section className="relative bg-obsidian text-purewhite pt-28 sm:pt-32 pb-16 sm:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Headline, Description & Company Info */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-6 space-y-6"
              >
                <div className="flex items-center space-x-2.5 rtl:space-x-reverse font-space text-xs uppercase tracking-[0.28em] text-signature-red font-bold">
                  <span className="w-2 h-2 rounded-full bg-signature-red inline-block" />
                  <span>{c.hero.eyebrow}</span>
                </div>

                <h1 className="uppercase tracking-tight leading-[0.9] select-none">
                  <span
                    className={`block font-extrabold text-4xl sm:text-5xl xl:text-6xl text-purewhite ${
                      isArabic ? 'font-arabic' : 'font-space'
                    }`}
                  >
                    {c.hero.line1}
                  </span>
                  <span
                    className={`block italic font-semibold text-4xl sm:text-5xl xl:text-6xl text-signature-red pt-1 ${
                      isArabic ? 'font-arabic-serif' : 'font-cormorant'
                    }`}
                  >
                    {c.hero.line2}
                  </span>
                </h1>

                <p className="font-inter text-base sm:text-lg text-ivory/80 leading-relaxed border-s-2 border-signature-red ps-4">
                  {c.hero.subtitle}
                </p>

                {/* YSA Media L.L.C Details */}
                <div className="p-5 bg-charcoal/50 border border-charcoal rounded-sm space-y-3">
                  <div className="font-space text-sm font-bold text-purewhite uppercase tracking-wider flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-signature-red" />
                    <span>{c.hero.companyName}</span>
                  </div>
                  <ul className="space-y-2.5 text-xs sm:text-sm font-inter text-ivory/80 divide-y divide-charcoal/60">
                    <li className="pt-2 flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-signature-red shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-purewhite font-medium">Location:</strong>{' '}
                        {c.hero.location}
                      </span>
                    </li>
                    <li className="pt-2 flex items-center gap-2.5">
                      <Globe className="w-4 h-4 text-signature-red shrink-0" />
                      <span>
                        <strong className="text-purewhite font-medium">Website:</strong>{' '}
                        <a
                          href="https://www.ysamedia.ae"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-ivory hover:text-signature-red underline underline-offset-4 transition-colors"
                        >
                          {c.hero.website}
                        </a>
                      </span>
                    </li>
                    <li className="pt-2 flex items-center gap-2.5">
                      <Tv className="w-4 h-4 text-signature-red shrink-0" />
                      <span>
                        <strong className="text-purewhite font-medium">Media Partner:</strong>{' '}
                        <span className="text-purewhite font-semibold">{c.hero.mediaPartner}</span>
                      </span>
                    </li>
                    <li className="pt-2 flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-signature-red shrink-0" />
                      <span>
                        <strong className="text-purewhite font-medium">Email:</strong>{' '}
                        <a
                          href={`mailto:${contactConfig.email}`}
                          className="text-ivory hover:text-signature-red underline underline-offset-4 transition-colors"
                        >
                          {contactConfig.email}
                        </a>
                      </span>
                    </li>
                    <li className="pt-2 flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-signature-red shrink-0" />
                      <span>
                        <strong className="text-purewhite font-medium">Phone / WhatsApp:</strong>{' '}
                        <a
                          href={`tel:${contactConfig.phoneNumber}`}
                          className="text-ivory hover:text-signature-red underline underline-offset-4 transition-colors"
                        >
                          {contactConfig.phoneDisplay}
                        </a>
                      </span>
                    </li>
                  </ul>
                </div>
              </motion.div>

              {/* Right Column: Contact Form */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="lg:col-span-6 bg-charcoal-dark border border-charcoal p-6 sm:p-8 rounded-sm shadow-2xl"
              >
                {submitted ? (
                  <div className="py-12 text-center space-y-4">
                    <CheckCircle2 className="w-12 h-12 text-signature-red mx-auto" />
                    <h2 className="font-space text-2xl font-bold uppercase text-purewhite">
                      {isArabic ? 'تم استلام رسالتك بنجاح' : 'Message Received'}
                    </h2>
                    <p className="font-inter text-sm text-ivory/75 max-w-md mx-auto">
                      {isArabic
                        ? 'شكراً لتواصلك مع واي إس إيه ميديا. سيتواصل معك فريقنا قريباً.'
                        : 'Thank you for contacting YSA Media. Our team will get back to you shortly.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          phone: '',
                          service: 'Video Production & Professional Filming',
                          message: '',
                        });
                      }}
                      className="mt-4 px-6 py-3 bg-signature-red hover:bg-red-700 text-purewhite font-space text-xs font-bold uppercase tracking-widest rounded-sm transition-colors"
                    >
                      {isArabic ? 'إرسال رسالة أخرى' : 'SEND ANOTHER MESSAGE'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="border-b border-charcoal pb-3 mb-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-signature-red font-bold">
                        {isArabic ? 'نموذج التواصل المباشر' : 'DIRECT ENQUIRY FORM'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-space text-xs uppercase tracking-wider text-ivory/70 mb-1.5"
                        >
                          {isArabic ? 'الاسم الكامل *' : 'Full Name *'}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder={isArabic ? 'أدخل اسمك' : 'Your name'}
                          className="w-full bg-obsidian border border-charcoal focus:border-signature-red text-purewhite px-4 py-3 text-sm font-inter rounded-sm outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-space text-xs uppercase tracking-wider text-ivory/70 mb-1.5"
                        >
                          {isArabic ? 'البريد الإلكتروني *' : 'Email Address *'}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@company.com"
                          className="w-full bg-obsidian border border-charcoal focus:border-signature-red text-purewhite px-4 py-3 text-sm font-inter rounded-sm outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block font-space text-xs uppercase tracking-wider text-ivory/70 mb-1.5"
                        >
                          {isArabic ? 'رقم الهاتف' : 'Phone / WhatsApp'}
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+971 50 000 0000"
                          className="w-full bg-obsidian border border-charcoal focus:border-signature-red text-purewhite px-4 py-3 text-sm font-inter rounded-sm outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-service"
                          className="block font-space text-xs uppercase tracking-wider text-ivory/70 mb-1.5"
                        >
                          {isArabic ? 'الخدمة المطلوبة' : 'Service of Interest'}
                        </label>
                        <select
                          id="contact-service"
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full bg-obsidian border border-charcoal focus:border-signature-red text-purewhite px-4 py-3 text-sm font-inter rounded-sm outline-none transition-colors"
                        >
                          {SERVICE_NAV_ITEMS.map((item) => (
                            <option key={item.id} value={item.nameEn}>
                              {isArabic ? item.nameAr : item.nameEn}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-space text-xs uppercase tracking-wider text-ivory/70 mb-1.5"
                      >
                        {isArabic ? 'تفاصيل المشروع *' : 'Project Details *'}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder={
                          isArabic
                            ? 'أخبرنا عن مشروعك أو استفسارك...'
                            : 'Tell us about your project, goals, or enquiry...'
                        }
                        className="w-full bg-obsidian border border-charcoal focus:border-signature-red text-purewhite px-4 py-3 text-sm font-inter rounded-sm outline-none transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-signature-red hover:bg-red-700 text-purewhite font-space text-xs font-bold uppercase tracking-[0.2em] rounded-sm transition-colors shadow-lg"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isArabic ? 'إرسال الرسالة' : 'SEND MESSAGE'}</span>
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <AiChatbot />
      <LiveStreamModal isOpen={liveStreamOpen} onClose={() => setLiveStreamOpen(false)} />
    </div>
  );
};

export default ContactPage;
