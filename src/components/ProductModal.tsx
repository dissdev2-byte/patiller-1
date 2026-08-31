import React, { useState } from 'react';
import { X, MessageCircle, Check, Tag, ShieldCheck, Truck, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { storeConfig, getWhatsAppUrl } from '../config/storeData';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const [selectedSize, setSelectedSize] = useState<number | null>(null);

  if (!product) return null;

  const formattedPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(product.price);

  const formattedOriginalPrice = product.originalPrice
    ? new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
      }).format(product.originalPrice)
    : null;

  const handleWhatsAppInquiry = () => {
    let customText = `Olá! Tenho interesse no ${product.name} que vi no site da PATILLER.`;
    if (selectedSize) {
      customText += ` (Tamanho: ${selectedSize})`;
    }
    const finalUrl = `${storeConfig.whatsappBaseUrl}?text=${encodeURIComponent(customText)}`;
    window.open(finalUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      id="product-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="product-modal-content"
        className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 animate-slideUp max-h-[90vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#081A33]/80 hover:bg-[#FF4F87] text-white transition-colors"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Image Column */}
        <div className="md:w-1/2 relative bg-slate-900 min-h-[260px] md:min-h-full">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 rounded-full bg-[#081A33]/90 text-white text-xs font-bold uppercase tracking-wider border border-[#FF4F87]/40 shadow-sm">
              {product.categoryLabel}
            </span>
          </div>
        </div>

        {/* Product Details Column */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto space-y-6">
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-extrabold text-[#081A33] font-heading">
                {product.name}
              </h2>
              <div className="flex items-baseline gap-3 mt-2">
                <span className="text-2xl font-black text-[#081A33]">
                  {formattedPrice}
                </span>
                {formattedOriginalPrice && (
                  <span className="text-sm text-slate-400 line-through">
                    {formattedOriginalPrice}
                  </span>
                )}
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {product.description}
            </p>

            {/* Size Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                  Escolha o Tamanho:
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`w-11 h-11 rounded-xl text-xs font-bold border transition-all duration-150 ${
                        selectedSize === size
                          ? 'bg-[#081A33] text-white border-[#081A33] ring-2 ring-[#FF4F87]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#FF4F87]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Benefits Checklist */}
            <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#FF4F87]" />
                <span>Produto original com garantia PATILLER</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#FF4F87]" />
                <span>Consulte opções de envio e retirada rápida</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#FF4F87]" />
                <span>Pagamento facilitado e atendimento 1 a 1</span>
              </div>
            </div>
          </div>

          {/* Action WhatsApp Button */}
          <div className="pt-4">
            <button
              type="button"
              onClick={handleWhatsAppInquiry}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#FF4F87] to-[#e63974] hover:from-[#ff3a79] hover:to-[#d82a67] text-white font-bold text-sm shadow-lg shadow-[#FF4F87]/30 hover:shadow-xl hover:shadow-[#FF4F87]/50 transition-all duration-200"
            >
              <MessageCircle className="w-5 h-5 fill-white/20" />
              <span>Chamar no WhatsApp {selectedSize ? `(Tamanho ${selectedSize})` : ''}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
