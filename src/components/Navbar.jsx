import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Radio, Menu, X, ArrowRight, ChevronDown, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SERVICE_NAV_ITEMS } from '../data/servicesData';
import YsaLogo from './YsaLogo';

export const Navbar = ({ onOpenLiveModal }) => {
  const { lang, toggleLanguage, t } = useLanguage();
  const isArabic = lang === 'ar';
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownContainerRef = useRef(null);
  const servicesTriggerRef = useRef(null);
  const location = useLocation();

  const isServiceRoute = location.pathname.startsWith('/services/');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  // Global Escape handler while dropdown is open
  useEffect(() => {
    if (!servicesOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        servicesTriggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [servicesOpen]);

  const handleDropdownBlur = (e) => {
    if (
      dropdownContainerRef.current &&
      !dropdownContainerRef.current.contains(e.relatedTarget)
    ) {
      setServicesOpen(false);
    }
  };

  const beforeServices = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.about, path: '/about' },
  ];

  const afterServices = [
    { name: t.nav.videos, path: '/videos' },
    { name: t.nav.contact, path: '/contact' },
  ];

  const renderDesktopNavLink = (link) => (
    <NavLink
      key={link.path}
      to={link.path}
      className={({ isActive }) =>
        `relative py-1.5 px-2 transition-colors duration-200 uppercase font-medium ${
          isActive ? 'text-purewhite' : 'text-ivory/70 hover:text-purewhite'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span>{link.name}</span>
          {isActive && (
            <motion.div
              layoutId="activeNavIndicator"
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-signature-red shadow-red-subtle"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
        </>
      )}
    </NavLink>
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-obsidian/95 backdrop-blur-md border-b border-charcoal py-3 shadow-2xl'
            : 'bg-gradient-to-b from-obsidian/90 via-obsidian/60 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Left: Original YSA MEDIA Logo */}
          <div className="flex-shrink-0 flex items-center">
            <YsaLogo size="md" isDark={true} />
          </div>

          {/* Center: Desktop Navigation with Editorial Services Dropdown */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center space-x-1 lg:space-x-8 rtl:space-x-reverse font-space text-sm tracking-wide"
          >
            {beforeServices.map(renderDesktopNavLink)}

            {/* SERVICES Mega-Dropdown Trigger (Does NOT navigate on click) */}
            <div
              ref={dropdownContainerRef}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
              onBlur={handleDropdownBlur}
              className="relative"
            >
              <button
                ref={servicesTriggerRef}
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                aria-controls="desktop-services-dropdown"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`relative py-1.5 px-2 inline-flex items-center gap-1.5 transition-colors duration-200 uppercase font-medium focus:outline-none focus-visible:ring-1 focus-visible:ring-signature-red ${
                  isServiceRoute || servicesOpen
                    ? 'text-purewhite'
                    : 'text-ivory/70 hover:text-purewhite'
                }`}
              >
                <span>{t.nav.services}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    servicesOpen ? 'rotate-180 text-signature-red' : 'text-ivory/60'
                  }`}
                />
                {isServiceRoute && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-signature-red shadow-red-subtle"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </button>

              {/* Editorial Mega-Dropdown Panel with seamless hover bridge */}
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    id="desktop-services-dropdown"
                    role="menu"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-4 z-50 w-[560px] lg:w-[640px]"
                  >
                    <div className="bg-[#111111]/95 backdrop-blur-xl border border-charcoal shadow-2xl p-6 lg:p-7">
                      <div className="flex items-center justify-between border-b border-charcoal pb-3 mb-4">
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-signature-red" />
                          <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-ivory/60">
                            {isArabic ? 'التخصصات والخدمات' : 'CORE SERVICE DISCIPLINES'}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ivory/40">
                          01 — 06
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-x-7 gap-y-1.5">
                        {SERVICE_NAV_ITEMS.map((item) => {
                          const activeItem = location.pathname === item.path;
                          return (
                            <Link
                              key={item.id}
                              to={item.path}
                              role="menuitem"
                              onClick={() => setServicesOpen(false)}
                              className="group relative py-3 px-2 flex flex-col justify-between transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-signature-red"
                            >
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex items-baseline gap-2.5 min-w-0">
                                  <span className="font-mono text-[11px] font-bold text-signature-red shrink-0">
                                    {item.num}
                                  </span>
                                  <span
                                    className={`text-xs lg:text-[13px] font-medium leading-snug transition-colors duration-200 ${
                                      isArabic ? 'font-arabic' : 'font-space'
                                    } ${
                                      activeItem
                                        ? 'text-purewhite font-semibold'
                                        : 'text-ivory/80 group-hover:text-purewhite'
                                    }`}
                                  >
                                    {isArabic ? item.nameAr : item.nameEn}
                                  </span>
                                </div>

                                <ArrowRight
                                  aria-hidden="true"
                                  className={`w-3.5 h-3.5 shrink-0 transition-all duration-200 rtl:rotate-180 ${
                                    activeItem
                                      ? 'text-signature-red translate-x-1 rtl:-translate-x-1'
                                      : 'text-ivory/40 group-hover:text-signature-red group-hover:translate-x-1 rtl:group-hover:-translate-x-1'
                                  }`}
                                />
                              </div>

                              {/* Animated thin red line underneath on hover */}
                              <div
                                aria-hidden="true"
                                className="mt-2.5 h-[1px] w-full bg-charcoal/80 relative overflow-hidden"
                              >
                                <span
                                  className={`absolute inset-y-0 start-0 bg-signature-red transition-all duration-300 ease-out ${
                                    activeItem ? 'w-full' : 'w-0 group-hover:w-full'
                                  }`}
                                />
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {afterServices.map(renderDesktopNavLink)}
          </nav>

          {/* Right: Language Selector & Outlined WATCH LIVE Button */}
          <div className="hidden md:flex items-center space-x-4 lg:space-x-6 rtl:space-x-reverse">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1.5 rtl:space-x-reverse text-xs uppercase tracking-wider text-ivory/80 hover:text-purewhite px-2.5 py-1.5 rounded border border-charcoal hover:border-ivory/30 transition-all font-space"
              title="Switch language"
            >
              <Globe className="w-3.5 h-3.5 text-signature-red" />
              <span>{t.nav.languageToggle}</span>
            </button>

            {/* Outlined WATCH LIVE Button with Animated Broadcast Indicator */}
            <button
              onClick={onOpenLiveModal}
              className="group relative inline-flex items-center space-x-2.5 rtl:space-x-reverse px-4 py-2 border border-signature-red text-purewhite rounded-sm text-xs font-space font-bold tracking-widest uppercase transition-all duration-300 hover:bg-signature-red/10 hover:shadow-red-subtle focus:outline-none focus:ring-1 focus:ring-signature-red"
            >
              {/* Pulsing Red Broadcast Indicator */}
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signature-red opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-signature-red" />
              </span>

              <span className="text-purewhite font-semibold">{t.nav.watchLive}</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-3 rtl:space-x-reverse">
            <button
              onClick={onOpenLiveModal}
              className="inline-flex items-center space-x-1.5 px-2.5 py-1.5 border border-signature-red text-purewhite rounded text-xs font-space font-semibold uppercase"
            >
              <span className="h-2 w-2 rounded-full bg-signature-red animate-pulse" />
              <span>{t.nav.liveIndicator}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-ivory hover:text-purewhite focus:outline-none border border-charcoal rounded"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-signature-red" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Navigation Experience */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-obsidian flex flex-col justify-between pt-24 pb-8 px-6 md:hidden overflow-y-auto"
          >
            {/* Decorative Studio Background Watermark */}
            <div className="absolute top-1/3 right-4 opacity-5 pointer-events-none select-none text-9xl font-space font-black text-purewhite">
              YSA
            </div>

            <div className="relative z-10 space-y-6">
              <div className="border-b border-charcoal pb-4 mb-4 flex items-center justify-between">
                <span className="text-xs font-space uppercase tracking-widest text-signature-red">
                  YSA / Live In Motion
                </span>
                <button
                  onClick={toggleLanguage}
                  className="flex items-center space-x-1.5 text-xs text-ivory/80 uppercase font-space border border-charcoal px-3 py-1 rounded"
                >
                  <Globe className="w-3.5 h-3.5 text-signature-red" />
                  <span>{t.nav.languageToggle}</span>
                </button>
              </div>

              <nav className="flex flex-col space-y-3">
                {beforeServices.map((link, idx) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-2 text-2xl font-space uppercase tracking-tight transition-colors ${
                        isActive
                          ? 'text-signature-red font-bold'
                          : 'text-ivory hover:text-purewhite font-medium'
                      }`
                    }
                  >
                    <span>{link.name}</span>
                    <span className="text-xs font-mono text-ivory/40">0{idx + 1}</span>
                  </NavLink>
                ))}

                {/* Expandable SERVICES Accordion in Mobile Drawer */}
                <div className="border-y border-charcoal/80 py-1">
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    aria-controls="mobile-services-accordion"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className={`w-full flex items-center justify-between py-2.5 text-2xl font-space uppercase tracking-tight transition-colors ${
                      isServiceRoute || mobileServicesOpen
                        ? 'text-signature-red font-bold'
                        : 'text-ivory hover:text-purewhite font-medium'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{t.nav.services}</span>
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-300 ${
                          mobileServicesOpen ? 'rotate-180 text-signature-red' : 'text-ivory/50'
                        }`}
                      />
                    </span>
                    <span className="text-xs font-mono text-ivory/40">03</span>
                  </button>

                  <AnimatePresence initial={false}>
                    {mobileServicesOpen && (
                      <motion.div
                        id="mobile-services-accordion"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="ps-3 pb-3 pt-1 flex flex-col divide-y divide-charcoal/60 border-s border-signature-red/50 ms-1">
                          {SERVICE_NAV_ITEMS.map((item) => {
                            const isActive = location.pathname === item.path;
                            return (
                              <Link
                                key={item.id}
                                to={item.path}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`py-2.5 flex items-center justify-between gap-3 text-sm transition-colors ${
                                  isArabic ? 'font-arabic' : 'font-space'
                                } ${
                                  isActive
                                    ? 'text-purewhite font-semibold'
                                    : 'text-ivory/80 hover:text-purewhite'
                                }`}
                              >
                                <div className="flex items-baseline gap-2.5">
                                  <span className="font-mono text-[11px] font-bold text-signature-red">
                                    {item.num}
                                  </span>
                                  <span>{isArabic ? item.nameAr : item.nameEn}</span>
                                </div>
                                <ArrowRight className="w-3.5 h-3.5 text-signature-red/80 shrink-0 rtl:rotate-180" />
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {afterServices.map((link, idx) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-2 text-2xl font-space uppercase tracking-tight transition-colors ${
                        isActive
                          ? 'text-signature-red font-bold'
                          : 'text-ivory hover:text-purewhite font-medium'
                      }`
                    }
                  >
                    <span>{link.name}</span>
                    <span className="text-xs font-mono text-ivory/40">0{idx + 4}</span>
                  </NavLink>
                ))}
              </nav>

              <div className="pt-6 border-t border-charcoal">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenLiveModal();
                  }}
                  className="w-full flex items-center justify-center space-x-3 py-3.5 bg-signature-red text-purewhite font-space font-bold uppercase tracking-wider rounded-sm shadow-red-subtle"
                >
                  <Radio className="w-4 h-4 animate-pulse" />
                  <span>{t.nav.watchLive}</span>
                </button>
              </div>
            </div>

            <div className="relative z-10 pt-8 border-t border-charcoal/80 flex flex-col space-y-3 text-xs text-ivory/60 font-inter">
              <div className="flex items-center justify-between">
                <span>Dubai, United Arab Emirates</span>
                <span className="text-signature-red">ysamedia.ae</span>
              </div>
              <div className="flex items-center space-x-4">
                <a href="mailto:info@ysamedia.ae" className="flex items-center space-x-1 hover:text-purewhite">
                  <Mail className="w-3 h-3 text-signature-red" />
                  <span>info@ysamedia.ae</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
