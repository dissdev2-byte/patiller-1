import React from 'react';
import { CheckCircle2, Award, HeartHandshake, Zap, ArrowRight } from 'lucide-react';
import { storeConfig, getWhatsAppUrl } from '../config/storeData';

export const About: React.FC = () => {
  return (
    <section id="sobre" className="py-24 bg-[#081A33] text-white relative overflow-hidden">
      {/* Background Decorative Blob */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#FF4F87]/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Showcase & Brand Badges */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative mx-auto max-w-md">
              {/* Image Frame */}
              <div className="relative rounded-3xl overflow-hidden border-2 border-slate-700/60 shadow-2xl bg-[#102A52] group">
                <img
                  src="https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=800&q=80"
                  alt="Sneakers e calçados exclusivos da PATILLER"
                  className="w-full h-96 object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                
                {/* Image Gradient Tint */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#081A33] via-transparent to-transparent opacity-80" />
                
                {/* Overlay Text Inside Image */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF4F87] text-white text-xs font-bold uppercase tracking-wider mb-2">
                    <Award className="w-3.5 h-3.5" />
                    <span>Curadoria Especial</span>
                  </div>
                  <p className="text-white text-lg font-bold font-heading">
                    Design contemporâneo & conforto inegociável
                  </p>
                </div>
              </div>

              {/* Floating Floating Stat Box */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-[#102A52] border border-[#FF4F87]/40 rounded-2xl p-4 shadow-xl backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF4F87] to-[#e63974] flex items-center justify-center text-white">
                    <Zap className="w-6 h-6 fill-white/20" />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-white font-heading">100%</p>
                    <p className="text-xs text-slate-300">Foco na Experiência</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Text & Highlights */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF8FB3] bg-[#102A52] px-3.5 py-1.5 rounded-full border border-[#FF4F87]/30 inline-block mb-3">
                CONHEÇA NOSSA HISTÓRIA
              </span>
              <h2 id="about-heading" className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
                {storeConfig.about.title}
              </h2>
            </div>

            <p className="text-lg text-slate-200 leading-relaxed font-medium">
              "{storeConfig.about.paragraph1}"
            </p>

            <p className="text-base text-slate-400 leading-relaxed">
              {storeConfig.about.paragraph2}
            </p>

            {/* 4 Highlights with Checkmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {storeConfig.about.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#102A52]/70 border border-slate-700/50 hover:border-[#FF4F87]/40 transition-colors"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#FF4F87] shrink-0" />
                  <span className="text-sm font-semibold text-white tracking-wide">{item}</span>
                </div>
              ))}
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800">
              {storeConfig.about.stats.map((stat, idx) => (
                <div key={idx} className="text-center sm:text-left">
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#FF8FB3] font-heading">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-400 mt-1 font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA Link */}
            <div className="pt-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#FF8FB3] hover:text-white group transition-colors"
              >
                <span>Converse com nossos especialistas de calçados</span>
                <ArrowRight className="w-4 h-4 text-[#FF4F87] group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
