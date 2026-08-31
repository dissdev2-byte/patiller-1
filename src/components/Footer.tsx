import React from 'react';
import { Instagram, MessageCircle, ArrowUp, Heart } from 'lucide-react';
import { storeConfig, getWhatsAppUrl } from '../config/storeData';

export const Footer: React.FC = () => {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const navHeight = 70;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - navHeight,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer id="main-footer" className="bg-[#081A33] text-white border-t border-slate-800 pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Slogan */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#FF4F87] to-[#FF8FB3] flex items-center justify-center text-white font-extrabold text-lg">
                P
              </div>
              <span className="text-2xl font-extrabold tracking-wider text-white font-heading">
                PATILLER
                <span className="text-[#FF4F87]">.</span>
              </span>
            </div>

            <p className="text-slate-300 text-sm max-w-sm leading-relaxed">
              "{storeConfig.tagline}"
            </p>
            <p className="text-slate-400 text-xs max-w-sm">
              Sua referência em tênis, calçados casuais, esportivos e botas de alta qualidade e estilo contemporâneo.
            </p>

            {/* Social Buttons */}
            <div className="flex items-center gap-3 pt-2">
              {/* Instagram */}
              <a
                id="footer-social-instagram"
                href={storeConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#102A52] hover:bg-[#FF4F87] flex items-center justify-center text-white transition-colors duration-200"
                aria-label="Instagram da PATILLER"
              >
                <Instagram className="w-4 h-4" />
              </a>

              {/* WhatsApp */}
              <a
                id="footer-social-whatsapp"
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#102A52] hover:bg-emerald-600 flex items-center justify-center text-white transition-colors duration-200"
                aria-label="WhatsApp da PATILLER"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white font-heading">
              Links Rápidos
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <a
                  href="#home"
                  onClick={(e) => handleNavClick(e, '#home')}
                  className="hover:text-[#FF8FB3] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#sobre"
                  onClick={(e) => handleNavClick(e, '#sobre')}
                  className="hover:text-[#FF8FB3] transition-colors"
                >
                  Sobre Nós
                </a>
              </li>
              <li>
                <a
                  href="#estoque"
                  onClick={(e) => handleNavClick(e, '#estoque')}
                  className="hover:text-[#FF8FB3] transition-colors"
                >
                  Nosso Estoque
                </a>
              </li>
              <li>
                <a
                  href="#endereco"
                  onClick={(e) => handleNavClick(e, '#endereco')}
                  className="hover:text-[#FF8FB3] transition-colors"
                >
                  Onde Estamos
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Contact / WhatsApp CTA */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white font-heading">
              Atendimento Exclusivo
            </h4>
            <p className="text-xs text-slate-300">
              Dúvidas sobre numeração, disponibilidade ou envio? Fale com a gente pelo WhatsApp.
            </p>
            <a
              id="footer-whatsapp-cta"
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#102A52] hover:bg-[#FF4F87] text-white text-xs font-bold border border-slate-700 hover:border-[#FF4F87] transition-colors w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4 text-[#FF8FB3]" />
              <span>{storeConfig.whatsappFormatted}</span>
            </a>
          </div>

        </div>

        {/* Bottom Credits & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p id="footer-copyright">
            © 2026 PATILLER — Todos os direitos reservados.
          </p>

          <button
            type="button"
            onClick={handleScrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#FF4F87]" />
          </button>
        </div>

      </div>
    </footer>
  );
};
