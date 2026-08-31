import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../config/storeData';

export const FloatingWhatsApp: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      id="floating-whatsapp-container"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-3"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Tooltip */}
      <div
        id="floating-whatsapp-tooltip"
        className={`bg-[#081A33] text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-lg border border-slate-700 whitespace-nowrap transition-all duration-300 pointer-events-none ${
          isHovered
            ? 'opacity-100 translate-x-0'
            : 'opacity-0 translate-x-2'
        }`}
      >
        <span className="text-[#FF8FB3]">Fale conosco</span>
        <span className="block text-[10px] text-slate-300 font-normal">WhatsApp Online</span>
      </div>

      {/* Floating Action Button */}
      <a
        id="floating-whatsapp-btn"
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-[#25D366] to-[#128C7E] text-white flex items-center justify-center shadow-2xl shadow-emerald-900/50 hover:scale-110 active:scale-95 transition-all duration-200 group animate-pulse-glow"
        aria-label="Fale conosco no WhatsApp"
        title="Fale conosco no WhatsApp"
      >
        {/* WhatsApp Icon */}
        <MessageCircle className="w-7 h-7 fill-white/20 text-white" />

        {/* Online Status Dot */}
        <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-[#FF4F87] border-2 border-white rounded-full" />
      </a>
    </div>
  );
};
