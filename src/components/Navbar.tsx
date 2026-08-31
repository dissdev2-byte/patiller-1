import React, { useState, useEffect } from 'react';
import { Instagram, MessageCircle, Menu, X, ArrowUpRight } from 'lucide-react';
import { storeConfig, getWhatsAppUrl } from '../config/storeData';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Sobre Nós', href: '#sobre' },
    { label: 'Estoque', href: '#estoque' },
    { label: 'Endereço', href: '#endereco' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const navHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - navHeight,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#081A33]/90 backdrop-blur-md shadow-lg shadow-black/20 py-3.5 border-b border-[#102A52]/60'
          : 'bg-gradient-to-b from-[#081A33]/95 via-[#081A33]/80 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            id="nav-logo"
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#FF4F87] to-[#FF8FB3] flex items-center justify-center text-white font-extrabold text-lg shadow-md shadow-[#FF4F87]/30 group-hover:scale-105 transition-transform duration-200">
              P
            </div>
            <span className="text-2xl sm:text-3xl font-extrabold tracking-wider text-white font-heading">
              PATILLER
              <span className="text-[#FF4F87] font-black">.</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav-menu" className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.label}
                  id={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-sm font-medium transition-colors duration-200 relative py-1 ${
                    isActive
                      ? 'text-[#FF4F87] font-semibold'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#FF4F87] rounded-full animate-fadeIn" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {/* Instagram Button */}
            <a
              id="nav-instagram-button"
              href={storeConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full text-slate-300 hover:text-white bg-[#102A52]/60 hover:bg-[#102A52] border border-slate-700/50 transition-all duration-200 hover:scale-105"
              title="Instagram @patiller.calçados"
              aria-label="Instagram da Patiller"
            >
              <Instagram className="w-4 h-4 text-[#FF8FB3]" />
            </a>

            {/* WhatsApp Highlighted Button (Fale Conosco) */}
            <a
              id="nav-whatsapp-cta-button"
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF4F87] to-[#e63974] hover:from-[#ff3a79] hover:to-[#d82a67] text-white text-sm font-semibold shadow-md shadow-[#FF4F87]/25 hover:shadow-lg hover:shadow-[#FF4F87]/40 hover:-translate-y-0.5 transition-all duration-200"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span>Fale Conosco</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-200 hover:text-white bg-[#102A52]/80 border border-slate-700/60 focus:outline-none focus:ring-2 focus:ring-[#FF4F87]"
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-drawer"
          className="md:hidden bg-[#081A33]/98 border-b border-[#102A52] px-5 pt-3 pb-6 space-y-3 animate-fadeIn"
        >
          <div className="flex flex-col space-y-2 pt-2 pb-3 border-b border-slate-800">
            {navLinks.map((link) => (
              <a
                key={link.label}
                id={`mobile-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-base font-medium text-slate-200 hover:text-[#FF4F87] py-2 px-3 rounded-lg hover:bg-[#102A52]/50 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <a
              id="mobile-nav-instagram"
              href={storeConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#102A52]/80 text-slate-200 hover:text-white text-sm font-medium border border-slate-700/50"
            >
              <div className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-[#FF8FB3]" />
                <span>{storeConfig.instagramHandle}</span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </a>

            <a
              id="mobile-nav-whatsapp"
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-gradient-to-r from-[#FF4F87] to-[#e63974] text-white text-sm font-semibold shadow-md shadow-[#FF4F87]/30 text-center"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span>Fale Conosco pelo WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
