import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import AiChatbot from '../AiChatbot';
import LiveStreamModal from '../LiveStreamModal';
import { useLanguage } from '../../context/LanguageContext';

export const ServicePageShell = ({ children }) => {
  const { isRTL } = useLanguage();
  const [liveStreamOpen, setLiveStreamOpen] = useState(false);

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className={`min-h-screen bg-obsidian text-purewhite selection:bg-signature-red selection:text-purewhite overflow-x-clip ${
        isRTL ? 'font-arabic' : ''
      }`}
    >
      <Navbar onOpenLiveModal={() => setLiveStreamOpen(true)} />

      <main>{children}</main>

      <Footer />
      <AiChatbot />
      <LiveStreamModal
        isOpen={liveStreamOpen}
        onClose={() => setLiveStreamOpen(false)}
      />
    </div>
  );
};

export default ServicePageShell;
