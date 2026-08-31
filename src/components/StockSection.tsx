import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { ProductCategory, Product } from '../types';
import { storeProducts } from '../config/storeData';
import { ProductCard } from './ProductCard';
import { ProductModal } from './ProductModal';

export const StockSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const categories: Array<{ id: ProductCategory; label: string }> = [
    { id: 'todos', label: 'Todos' },
    { id: 'tenis', label: 'Tênis' },
    { id: 'casual', label: 'Casual' },
    { id: 'esportivo', label: 'Esportivo' },
    { id: 'botas', label: 'Botas' },
  ];

  // Dynamic filter by category & search query
  const filteredProducts = useMemo(() => {
    return storeProducts.filter((product) => {
      const matchesCategory =
        activeCategory === 'todos' || product.category === activeCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="estoque" className="py-24 bg-[#F5F6F8] text-[#081A33] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF4F87] bg-pink-50 border border-pink-200 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#FF4F87]" />
            <span>CATÁLOGO ATUALIZADO</span>
          </span>
          <h2 id="stock-section-title" className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-[#081A33] tracking-tight">
            NOSSO ESTOQUE
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mt-3 font-normal">
            Encontre o par perfeito para o seu estilo.
          </p>
        </div>

        {/* Filter Controls & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Filter Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`filter-btn-${cat.id}`}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#081A33] text-white shadow-md shadow-[#081A33]/20 ring-2 ring-[#FF4F87]'
                      : 'bg-white text-slate-600 hover:text-[#081A33] hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat.label}
                  {cat.id === 'todos' && (
                    <span className="ml-1.5 text-xs opacity-70">({storeProducts.length})</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Search Input Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="product-search-input"
              type="text"
              placeholder="Buscar calçado..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-slate-200 focus:border-[#FF4F87] focus:ring-2 focus:ring-[#FF4F87]/20 outline-none text-sm text-[#081A33] placeholder:text-slate-400 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            )}
          </div>

        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenModal={(prod) => setSelectedProduct(prod)}
              />
            ))}
          </div>
        ) : (
          /* Empty Search State */
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 max-w-md mx-auto">
            <SlidersHorizontal className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-[#081A33]">Nenhum calçado encontrado</h3>
            <p className="text-sm text-slate-500 mt-1 mb-5">
              Não encontramos produtos com os termos "{searchQuery}". Tente buscar por outra categoria ou limpe a busca.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('todos');
                setSearchQuery('');
              }}
              className="px-6 py-2.5 rounded-full bg-[#081A33] hover:bg-[#FF4F87] text-white text-sm font-bold transition-colors"
            >
              Ver Todos os Produtos
            </button>
          </div>
        )}

        {/* Bottom Helper Notice */}
        <div className="mt-12 text-center">
          <p className="text-xs text-slate-500">
            * Valores e disponibilidade sujeitos a alteração sem aviso prévio. Consulte a numeração exata pelo WhatsApp.
          </p>
        </div>

      </div>

      {/* Quick View Details Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
};
