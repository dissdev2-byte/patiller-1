import React from 'react';
import { Instagram, Heart, MessageCircle, ExternalLink } from 'lucide-react';
import { storeConfig, instagramPosts } from '../config/storeData';

export const InstagramSection: React.FC = () => {
  return (
    <section id="instagram" className="py-20 bg-[#081A33] text-white relative overflow-hidden border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#102A52] text-xs font-bold text-[#FF8FB3] border border-[#FF4F87]/30 mb-3">
              <Instagram className="w-3.5 h-3.5 text-[#FF4F87]" />
              <span>{storeConfig.instagramHandle}</span>
            </div>
            <h2 id="instagram-section-title" className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
              ACOMPANHE A PATILLER
            </h2>
            <p className="text-base text-slate-300 mt-2">
              Novidades, modelos e muito estilo todos os dias.
            </p>
          </div>

          {/* Follow on Instagram Button */}
          <div>
            <a
              id="instagram-follow-btn"
              href={storeConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#FF4F87] to-[#e63974] hover:from-[#ff3a79] hover:to-[#d82a67] text-white text-sm font-bold shadow-lg shadow-[#FF4F87]/25 hover:shadow-xl hover:shadow-[#FF4F87]/40 hover:-translate-y-0.5 transition-all duration-200"
            >
              <Instagram className="w-4 h-4" />
              <span>Seguir no Instagram</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>
          </div>
        </div>

        {/* Simulated Instagram Post Grid (6 items) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {instagramPosts.map((post) => (
            <a
              key={post.id}
              id={`instagram-post-${post.id}`}
              href={storeConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden bg-[#102A52] border border-slate-800 cursor-pointer block"
            >
              {/* Post Image */}
              <img
                src={post.image}
                alt={post.alt}
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500 ease-out"
                loading="lazy"
              />

              {/* Hover Overlay with Pink/Blue tint & Instagram Icon */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#081A33]/90 via-[#FF4F87]/60 to-[#081A33]/80 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center p-3 text-center text-white backdrop-blur-[1px]">
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mb-2 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                  <Instagram className="w-5 h-5 text-white" />
                </div>
                
                <div className="flex items-center gap-3 text-xs font-bold text-white">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 fill-white" />
                    {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5 fill-white/80" />
                    Feed
                  </span>
                </div>

                <p className="text-[10px] text-slate-200 mt-2 line-clamp-2 px-1 font-medium hidden sm:block">
                  {post.caption}
                </p>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
