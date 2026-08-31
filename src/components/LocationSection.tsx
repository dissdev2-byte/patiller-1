import React from 'react';
import { MapPin, Clock, Phone, MessageCircle, Navigation, ExternalLink, Building2 } from 'lucide-react';
import { storeConfig, getWhatsAppUrl } from '../config/storeData';

export const LocationSection: React.FC = () => {
  return (
    <section id="endereco" className="py-24 bg-[#102A52] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF8FB3] bg-[#081A33] px-3.5 py-1.5 rounded-full border border-[#FF4F87]/30 inline-block mb-3">
            VISITE NOSSO ESPAÇO
          </span>
          <h2 id="location-section-title" className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
            ONDE ESTAMOS
          </h2>
          <p className="text-base text-slate-300 mt-2">
            Venha experimentar seu par perfeito ou solicite seu calçado pelo WhatsApp.
          </p>
        </div>

        {/* Two-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Store Information Card */}
          <div className="lg:col-span-5 bg-[#081A33] rounded-3xl p-8 border border-slate-700/80 shadow-2xl flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              
              {/* Store Title & Badge */}
              <div className="border-b border-slate-800 pb-5">
                <div className="flex items-center gap-2 text-[#FF8FB3] text-xs font-bold uppercase tracking-wider mb-1">
                  <Building2 className="w-4 h-4 text-[#FF4F87]" />
                  <span>Loja Física & Showroom</span>
                </div>
                <h3 className="text-2xl font-extrabold text-white font-heading">
                  {storeConfig.name} Calçados
                </h3>
              </div>

              {/* Notice / Address Placeholder (Clearly Identifiable) */}
              <div className="p-4 rounded-2xl bg-[#102A52]/70 border border-[#FF4F87]/40">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF8FB3] mb-1">
                  Identificação do Local:
                </p>
                <p className="text-sm font-bold text-white tracking-wide">
                  {storeConfig.address.placeholderLabel}
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  {storeConfig.address.street}, {storeConfig.address.city} - {storeConfig.address.state}
                </p>
              </div>

              {/* Detailed Specs List */}
              <div className="space-y-4 text-sm">
                {/* Address Item */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[#102A52] text-[#FF4F87] shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-white">Endereço</p>
                    <p className="text-slate-300 text-xs mt-0.5">
                      {storeConfig.address.street}
                    </p>
                    <p className="text-slate-400 text-xs">
                      {storeConfig.address.city} - {storeConfig.address.state}
                    </p>
                  </div>
                </div>

                {/* Hours Item */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[#102A52] text-[#FF8FB3] shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-white">Horário de Funcionamento</p>
                    <p className="text-slate-300 text-xs mt-0.5">
                      {storeConfig.address.hours}
                    </p>
                  </div>
                </div>

                {/* Phone & WhatsApp Item */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[#102A52] text-emerald-400 shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-white">Telefone & WhatsApp</p>
                    <p className="text-slate-300 text-xs mt-0.5">
                      {storeConfig.whatsappFormatted}
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Action Buttons: Como Chegar + Falar com Atendente */}
            <div className="space-y-3 pt-4 border-t border-slate-800">
              <a
                id="btn-como-chegar"
                href={storeConfig.address.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-2xl bg-white text-[#081A33] hover:bg-slate-100 font-bold text-sm shadow-md transition-all duration-200 group"
              >
                <Navigation className="w-4 h-4 text-[#FF4F87] group-hover:rotate-45 transition-transform" />
                <span>Como Chegar (Abrir no Google Maps)</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>

              <a
                id="btn-location-whatsapp"
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-2xl bg-[#102A52] hover:bg-[#FF4F87] text-white font-semibold text-xs border border-slate-700 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#FF8FB3]" />
                <span>Tirar Dúvida sobre a Localização</span>
              </a>
            </div>

          </div>

          {/* Right Column: Google Maps Responsive Embed */}
          <div className="lg:col-span-7 bg-[#081A33] rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl min-h-[380px] sm:min-h-[460px] relative flex flex-col">
            
            {/* Map Top Bar */}
            <div className="px-6 py-3.5 bg-[#081A33] border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Google Maps Integrado</span>
              </div>
              <span className="text-[11px] text-slate-400">
                PATILLER • Visualização Interativa
              </span>
            </div>

            {/* Embedded Responsive Iframe */}
            <div className="flex-1 w-full h-full relative">
              <iframe
                id="google-maps-iframe"
                title="Localização PATILLER no Google Maps"
                src={storeConfig.address.googleMapsEmbedSrc}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '380px' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-[25%] contrast-[1.1]"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
