import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { buildTelHref, buildWhatsAppHref } from '../data/contactConfig';

export const FloatingActions = () => {
  const whatsappHref = buildWhatsAppHref(
    "Hello YSA Media, I'd like to enquire about your services."
  );
  const telHref = buildTelHref() || 'tel:+97140000000';

  return (
    <div
      className="fixed bottom-6 left-6 z-40 flex flex-col gap-3 select-none"
      aria-label="Quick contact actions"
    >
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="WhatsApp"
        className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-purewhite shadow-xl flex items-center justify-center transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-purewhite"
      >
        <MessageCircle className="w-5 h-5" />
      </a>

      <a
        href={telHref}
        aria-label="Call YSA Media"
        title="Call Us"
        className="w-12 h-12 rounded-full bg-signature-red hover:bg-red-700 text-purewhite shadow-xl flex items-center justify-center transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-purewhite"
      >
        <Phone className="w-5 h-5" />
      </a>
    </div>
  );
};

export default FloatingActions;
