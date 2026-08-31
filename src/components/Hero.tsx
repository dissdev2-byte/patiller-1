import React from 'react';
import { ArrowRight, MessageCircle, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { storeConfig, getWhatsAppUrl } from '../config/storeData';

export const Hero: React.FC = () => {
  const handleScrollToStock = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const stockElement = document.getElementById('estoque');
    if (stockElement) {
      const navHeight = 70;
      const elementPosition = stockElement.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - navHeight,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 overflow-hidden bg-[#081A33] text-white"
    >
      {/* Background Abstract Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft Pink Radial Glow */}
        <div className="absolute top-1/4 -right-24 w-96 h-96 bg-[#FF4F87]/15 rounded-full blur-3xl" />
        
        {/* Deep Blue Glow */}
        <div className="absolute -bottom-20 -left-20 w-[32rem] h-[32rem] bg-[#102A52]/70 rounded-full blur-3xl" />
        
        {/* Geometric Grid Lines */}
        <div 
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #FFFFFF 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Diagonal soft accent line */}
        <div className="absolute top-1/3 left-1/4 w-72 h-px bg-gradient-to-r from-transparent via-[#FF4F87]/30 to-transparent -rotate-12" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text & CTAs (Left Column) */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left z-10">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#102A52]/80 border border-[#FF4F87]/30 text-xs font-semibold text-[#FF8FB3] backdrop-blur-sm shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#FF4F87]" />
              <span className="tracking-wide uppercase">Nova Coleção Exclusiva</span>
            </div>

            {/* Main Headline */}
            <h1
              id="hero-title"
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] font-heading"
            >
              Seu estilo <br className="hidden sm:inline" />
              começa <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF8FB3] via-[#FF4F87] to-[#FF8FB3]">pelos pés.</span>
            </h1>

            {/* Subtext */}
            <p
              id="hero-subtitle"
              className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed"
            >
              {storeConfig.subtagline}
            </p>

            {/* Dual CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              {/* Button 1: Ver Estoque */}
              <a
                id="hero-btn-estoque"
                href="#estoque"
                onClick={handleScrollToStock}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white text-[#081A33] hover:bg-slate-100 font-bold text-base shadow-lg shadow-white/10 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 group"
              >
                <span>Ver Estoque</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 text-[#FF4F87] transition-transform duration-200" />
              </a>

              {/* Button 2: Chamar no WhatsApp */}
              <a
                id="hero-btn-whatsapp"
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#FF4F87] to-[#e63974] hover:from-[#ff3a79] hover:to-[#d82a67] text-white font-bold text-base shadow-lg shadow-[#FF4F87]/30 hover:shadow-[#FF4F87]/50 hover:-translate-y-0.5 transition-all duration-200"
              >
                <MessageCircle className="w-5 h-5 fill-white/20" />
                <span>Chamar no WhatsApp</span>
              </a>
            </div>

            {/* Trust Highlights */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-300 border-t border-slate-800/80">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#FF4F87]" />
                <span>Garantia de Qualidade</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#FF8FB3]" />
                <span>Atendimento Imediato</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-emerald-400 font-medium">WhatsApp Online Agora</span>
              </div>
            </div>
          </div>

          {/* Footwear Visual Showcase (Right Column) */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Sneaker Main Card Frame */}
            <div className="relative w-full max-w-md mx-auto">
              
              {/* Back Soft Ambient Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#FF4F87] to-[#102A52] rounded-3xl blur-xl opacity-40 group-hover:opacity-60 transition duration-500" />

              {/* Main Card Container */}
              <div className="relative bg-[#102A52]/90 border border-slate-700/60 rounded-3xl p-6 backdrop-blur-md shadow-2xl overflow-hidden">
                
                {/* Floating Category Tag */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#FF8FB3] bg-[#081A33]/80 px-3 py-1 rounded-full border border-[#FF4F87]/30">
                    Destaque da Semana
                  </span>
                  <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                    <span>★ 4.9</span>
                    <span className="text-slate-400 font-normal">(180+ avaliações)</span>
                  </div>
                </div>

                {/* Sneaker Image Frame */}
                <div className="relative h-64 sm:h-72 w-full rounded-2xl overflow-hidden bg-gradient-to-b from-[#081A33]/80 to-[#102A52] flex items-center justify-center group">
                  <img
                    src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=85"
                    alt="Sneaker em destaque PATILLER"
                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="eager"
                  />
                  
                  {/* Overlay Gradient on Image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081A33]/80 via-transparent to-transparent" />

                  {/* Brand watermark badge on image */}
                  <div className="absolute bottom-3 left-3 bg-[#081A33]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700">
                    <p className="text-xs text-white font-bold tracking-wider font-heading">PATILLER EXCLUSIVE</p>
                  </div>
                </div>

                {/* Card Bottom Meta */}
                <div className="mt-5 flex items-center justify-between pt-3 border-t border-slate-700/50">
                  <div>
                    <h3 className="text-base font-bold text-white">Air Jordan Retro High</h3>
                    <p className="text-xs text-slate-400">Sneaker Streetwear Premium</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-[#FF8FB3] block font-medium">Pronta Entrega</span>
                    <span className="text-lg font-extrabold text-white">R$ 799,90</span>
                  </div>
                </div>

              </div>

              {/* Floating Stat Badge 1 (Top Left) */}
              <div className="absolute -top-4 -left-4 sm:-left-6 bg-[#081A33]/95 border border-[#FF4F87]/40 rounded-2xl p-3 shadow-xl backdrop-blur-md hidden sm:flex items-center gap-3 animate-float-slow">
                <div className="w-10 h-10 rounded-xl bg-[#FF4F87]/20 flex items-center justify-center text-[#FF4F87]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Design & Conforto</p>
                  <p className="text-sm font-bold text-white">100% Autêntico</p>
                </div>
              </div>

              {/* Floating Stat Badge 2 (Bottom Right) */}
              <div className="absolute -bottom-4 -right-4 sm:-right-6 bg-[#081A33]/95 border border-[#102A52] rounded-2xl p-3 shadow-xl backdrop-blur-md hidden sm:flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <MessageCircle className="w-5 h-5 fill-emerald-400/20" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Atendimento</p>
                  <p className="text-sm font-bold text-white">Via WhatsApp</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
