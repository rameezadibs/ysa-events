import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import SeoManager from './components/SeoManager';
import FloatingActions from './components/FloatingActions';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import VideosPage from './pages/VideosPage';
import ContactPage from './pages/ContactPage';
import VideoProductionPage from './pages/services/VideoProductionPage';
import TelevisionAdvertisingPage from './pages/services/TelevisionAdvertisingPage';
import DigitalMarketingPage from './pages/services/DigitalMarketingPage';
import CreativeContentPage from './pages/services/CreativeContentPage';
import EventMediaCoveragePage from './pages/services/EventMediaCoveragePage';
import BrandPromotionsPage from './pages/services/BrandPromotionsPage';

// Scroll to top on route navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export const App = () => {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <SeoManager />
        <ScrollToTop />
        <FloatingActions />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/video-production" element={<VideoProductionPage />} />
          <Route path="/services/television-advertising" element={<TelevisionAdvertisingPage />} />
          <Route path="/services/digital-marketing" element={<DigitalMarketingPage />} />
          <Route path="/services/creative-content" element={<CreativeContentPage />} />
          <Route path="/services/event-media-coverage" element={<EventMediaCoveragePage />} />
          <Route path="/services/brand-promotions" element={<BrandPromotionsPage />} />
          <Route path="/videos" element={<VideosPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
};

export default App;
