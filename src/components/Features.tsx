import React from 'react';
import { Truck, Footprints, MessageSquare, Sparkles } from 'lucide-react';
import { storeDifferentials } from '../config/storeData';

export const Features: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Truck':
        return <Truck className="w-6 h-6 text-[#FF4F87]" />;
      case 'Footprints':
        return <Footprints className="w-6 h-6 text-[#FF4F87]" />;
      case 'MessageSquare':
      case 'MessageSquareCheck':
        return <MessageSquare className="w-6 h-6 text-[#FF4F87]" />;
      case 'Sparkles':
      default:
        return <Sparkles className="w-6 h-6 text-[#FF4F87]" />;
    }
  };

  return (
    <section id="diferenciais" className="py-16 bg-[#102A52] text-white relative z-20 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF8FB3] bg-[#081A33] px-3.5 py-1.5 rounded-full border border-[#FF4F87]/30 inline-block mb-3">
            POR QUE ESCOLHER A PATILLER
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
            Excelência em cada detalhe do seu calçado
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {storeDifferentials.map((item, index) => (
            <div
              key={item.id}
              id={`differential-card-${index}`}
              className="bg-[#081A33]/80 hover:bg-[#081A33] border border-slate-800 hover:border-[#FF4F87]/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/30 group"
            >
              {/* Icon Container with glowing hover */}
              <div className="w-13 h-13 rounded-xl bg-[#102A52] group-hover:bg-[#FF4F87]/15 border border-slate-700/60 group-hover:border-[#FF4F87]/50 flex items-center justify-center mb-5 transition-colors duration-300">
                {getIcon(item.iconName)}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#FF8FB3] transition-colors duration-200">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
