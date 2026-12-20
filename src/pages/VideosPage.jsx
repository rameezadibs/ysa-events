import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LiveBroadcastSection from '../components/LiveBroadcastSection';
import AiChatbot from '../components/AiChatbot';
import ShowreelModal from '../components/ShowreelModal';
import LiveStreamModal from '../components/LiveStreamModal';
import ContactModal from '../components/ContactModal';
import { useLanguage } from '../context/LanguageContext';
import { kay2TvVideos } from '../data/content';
import { Play, Tv, Youtube, Radio, Filter, RotateCw } from 'lucide-react';

export const VideosPage = () => {
  const { t, isRTL, lang } = useLanguage();
  const [liveStreamOpen, setLiveStreamOpen] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedVideo, setSelectedVideo] = useState(null);

  const categories = ['All', 'Morning Show', 'News Bulletin', 'Musical Stage', 'Outside Broadcast', 'Entertainment'];

  const filteredVideos = activeCategory === 'All'
    ? kay2TvVideos
    : kay2TvVideos.filter(v => v.category === activeCategory);

  const handlePlayVideo = (video) => {
    setSelectedVideo(video);
    setShowreelOpen(true);
  };

  return (
    <div className="min-h-screen bg-obsidian text-purewhite selection:bg-signature-red selection:text-purewhite">
      <Navbar
        onOpenLiveModal={() => setLiveStreamOpen(true)}
        onOpenContactModal={() => setContactModalOpen(true)}
      />

      <main className="pt-28 pb-24">
        {/* Live Broadcast Feature Section */}
        <LiveBroadcastSection
          onOpenLiveModal={() => setLiveStreamOpen(true)}
          onPlayVideo={handlePlayVideo}
        />

        {/* Videos Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Video Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {kay2TvVideos.map((video) => (
              <div
                key={video.id}
                onClick={() => handlePlayVideo(video)}
                className="group cursor-pointer bg-charcoal-dark border border-charcoal hover:border-signature-red/50 rounded overflow-hidden shadow-xl transition-all"
              >
                <div className="relative aspect-video w-full bg-black overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 flex items-center justify-center transition-colors">
                    <div className="w-10 h-10 rounded-full bg-signature-red text-purewhite flex items-center justify-center group-hover:scale-110 shadow-red-glow transition-transform">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </div>
                  </div>
                  <span className="absolute bottom-2 right-2 bg-obsidian/90 text-[10px] font-mono px-1.5 py-0.5 rounded text-purewhite">
                    {video.duration}
                  </span>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono text-ivory/50">
                    <span className="text-signature-red font-semibold">{video.category}</span>
                    <span>{video.views}</span>
                  </div>
                  <h3 className="font-space text-sm font-bold text-purewhite line-clamp-2 group-hover:text-signature-red transition-colors">
                    {lang === 'ar' ? video.titleAr : video.title}
                  </h3>
                  <div className="text-[11px] font-mono text-ivory/40">
                    {lang === 'ar' ? video.dateAr : video.date}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <AiChatbot onOpenContactModal={() => setContactModalOpen(true)} />
      <ShowreelModal isOpen={showreelOpen} onClose={() => setShowreelOpen(false)} />
      <LiveStreamModal isOpen={liveStreamOpen} onClose={() => setLiveStreamOpen(false)} />
      <ContactModal isOpen={contactModalOpen} onClose={() => setContactModalOpen(false)} />
    </div>
  );
};

export default VideosPage;
