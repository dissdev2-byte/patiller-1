import React from 'react';
import { MessageCircle, Eye, Tag, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { getWhatsAppUrl } from '../config/storeData';

interface ProductCardProps {
  product: Product;
  onOpenModal: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onOpenModal }) => {
  // WhatsApp link with pre-filled message for this exact product
  const whatsappProductUrl = getWhatsAppUrl(product.name);

  // Currency formatter for BRL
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

  return (
    <div
      id={`product-card-${product.id}`}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-[#FF4F87]/40 shadow-sm hover:shadow-xl hover:shadow-slate-300/50 transition-all duration-300 flex flex-col hover:-translate-y-1.5 relative"
    >
      {/* Top Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 cursor-pointer" onClick={() => onOpenModal(product)}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Floating Badge (e.g. Mais Vendido, Destaque, Lançamento) */}
        {product.badge && (
          <div className="absolute top-3 left-3 bg-[#081A33]/90 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full border border-slate-700/60 shadow-sm flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#FF4F87]" />
            <span>{product.badge}</span>
          </div>
        )}

        {/* Quick View Button on Hover */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenModal(product);
          }}
          className="absolute inset-0 bg-[#081A33]/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 text-white text-xs font-bold"
          aria-label={`Ver detalhes de ${product.name}`}
        >
          <span className="px-4 py-2 rounded-full bg-[#081A33]/90 hover:bg-[#FF4F87] transition-colors border border-white/20 flex items-center gap-1.5 shadow-lg">
            <Eye className="w-4 h-4" />
            <span>Ver Detalhes</span>
          </span>
        </button>
      </div>

      {/* Card Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Category Tag */}
          <div className="flex items-center gap-1.5 mb-1.5">
            <Tag className="w-3 h-3 text-[#FF4F87]" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {product.categoryLabel}
            </span>
          </div>

          {/* Product Title */}
          <h3
            onClick={() => onOpenModal(product)}
            className="text-lg font-bold text-[#081A33] group-hover:text-[#FF4F87] transition-colors line-clamp-1 cursor-pointer font-heading"
            title={product.name}
          >
            {product.name}
          </h3>

          {/* Available Sizes Badge (optional teaser) */}
          {product.sizes && product.sizes.length > 0 && (
            <p className="text-xs text-slate-500 mt-1">
              Tamanhos: <span className="font-medium text-slate-700">{product.sizes.join(', ')}</span>
            </p>
          )}
        </div>

        {/* Pricing and Action Button */}
        <div className="pt-3 border-t border-slate-100 space-y-3">
          <div className="flex items-baseline justify-between">
            <div>
              {formattedOriginalPrice && (
                <span className="text-xs text-slate-400 line-through block font-medium">
                  {formattedOriginalPrice}
                </span>
              )}
              <span className="text-xl font-extrabold text-[#081A33] tracking-tight">
                {formattedPrice}
              </span>
            </div>
            
            <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
              Pronta Entrega
            </span>
          </div>

          {/* Primary Action Button: "Tenho Interesse" -> WhatsApp */}
          <a
            id={`btn-interesse-${product.id}`}
            href={whatsappProductUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#081A33] hover:bg-[#FF4F87] text-white text-sm font-bold shadow-sm hover:shadow-md hover:shadow-[#FF4F87]/30 transition-all duration-200 group/btn"
          >
            <MessageCircle className="w-4 h-4 text-[#FF8FB3] group-hover/btn:text-white transition-colors" />
            <span>Tenho Interesse</span>
          </a>
        </div>
      </div>
    </div>
  );
};
