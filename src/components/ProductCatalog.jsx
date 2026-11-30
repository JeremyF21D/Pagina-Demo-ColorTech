import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, RotateCcw, ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';
import {
  products,
  productCategories,
  productBrands,
  productPresentations,
} from '../data/paintData';
import { SectionReveal, RevealItem, REVEAL_EASE } from './SectionReveal';

function getPageNumbers(current, total) {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 3) return [1, 2, 3, 4, '...', total];
  if (current >= total - 2) return [1, '...', total - 3, total - 2, total - 1, total];
  return [1, '...', current - 1, current, current + 1, '...', total];
}

export default function ProductCatalog({ onAddToCart }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedPresentations, setSelectedPresentations] = useState([]);
  const [sortBy, setSortBy] = useState('featured');
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const itemsPerPage = isDesktop ? 9 : 8;

  // Solo productos con fotografía real asignada (sin placeholders vacíos)
  const validProducts = useMemo(
    () => products.filter(p => p.image && !p.image.includes('placeholder') && p.image !== ''),
    []
  );

  const availableBrands = useMemo(
    () => productBrands.filter(b => validProducts.some(p => p.brand === b)),
    [validProducts]
  );

  const availablePresentations = useMemo(
    () => productPresentations.filter(pr => validProducts.some(p => p.presentation === pr)),
    [validProducts]
  );

  const activeFilterCount =
    selectedCategories.length + selectedBrands.length + selectedPresentations.length;

  const hasActiveFilters =
    searchQuery.trim() !== '' || activeFilterCount > 0 || sortBy !== 'featured';

  function toggleFilter(value, list, setter) {
    setter(list.includes(value) ? list.filter(v => v !== value) : [...list, value]);
    setPage(1);
  }

  function clearFilters() {
    setSearchQuery('');
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedPresentations([]);
    setSortBy('featured');
    setPage(1);
  }

  const categoryCounts = useMemo(() => {
    const counts = {};
    for (const cat of productCategories) {
      counts[cat] = validProducts.filter(p => p.category === cat).length;
    }
    return counts;
  }, [validProducts]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = validProducts.filter(p => {
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.presentation.toLowerCase().includes(q);

      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(p.category);
      const matchesBrand =
        selectedBrands.length === 0 || selectedBrands.includes(p.brand);
      const matchesPresentation =
        selectedPresentations.length === 0 || selectedPresentations.includes(p.presentation);

      return matchesQuery && matchesCategory && matchesBrand && matchesPresentation;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'alpha') return [...list].sort((a, b) => a.name.localeCompare(b.name, 'es'));
    return list;
  }, [validProducts, searchQuery, selectedCategories, selectedBrands, selectedPresentations, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const currentPage = Math.min(page, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filtered.slice(start, start + itemsPerPage);
  }, [filtered, currentPage, itemsPerPage]);

  const startItem = filtered.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, filtered.length);
  const pageNumbers = getPageNumbers(currentPage, totalPages);

  const filterGroupsContent = (
    <div className="space-y-6">
      {/* Grupo 1: Categoría */}
      <div>
        <p className="text-xs font-mono uppercase tracking-label text-zinc-500 font-semibold mb-3">
          Categoría
        </p>
        <div className="space-y-2">
          <label className="flex items-center justify-between text-sm cursor-pointer group">
            <span className="flex items-center gap-2.5 text-zinc-800 group-hover:text-zinc-950">
              <input
                type="checkbox"
                checked={selectedCategories.length === 0}
                onChange={() => {
                  setSelectedCategories([]);
                  setPage(1);
                }}
                className="w-4 h-4 rounded border-zinc-300 text-[#FF3B1D] accent-[#FF3B1D] cursor-pointer"
              />
              Todos
            </span>
            <span className="font-mono text-xs text-zinc-400">({validProducts.length})</span>
          </label>

          {productCategories.map(cat => (
            <label key={cat} className="flex items-center justify-between text-sm cursor-pointer group">
              <span className="flex items-center gap-2.5 text-zinc-700 group-hover:text-zinc-950">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat)}
                  onChange={() => toggleFilter(cat, selectedCategories, setSelectedCategories)}
                  className="w-4 h-4 rounded border-zinc-300 text-[#FF3B1D] accent-[#FF3B1D] cursor-pointer"
                />
                {cat}
              </span>
              <span className="font-mono text-xs text-zinc-400">({categoryCounts[cat] || 0})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Grupo 2: Marca */}
      <div className="border-t border-zinc-200/80 pt-5">
        <p className="text-xs font-mono uppercase tracking-label text-zinc-500 font-semibold mb-3">
          Marca
        </p>
        <div className="space-y-2">
          {availableBrands.map(brand => (
            <label key={brand} className="flex items-center gap-2.5 text-sm text-zinc-700 hover:text-zinc-950 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleFilter(brand, selectedBrands, setSelectedBrands)}
                className="w-4 h-4 rounded border-zinc-300 text-[#FF3B1D] accent-[#FF3B1D] cursor-pointer"
              />
              {brand}
            </label>
          ))}
        </div>
      </div>

      {/* Grupo 3: Presentación */}
      <div className="border-t border-zinc-200/80 pt-5">
        <p className="text-xs font-mono uppercase tracking-label text-zinc-500 font-semibold mb-3">
          Presentación
        </p>
        <div className="space-y-2">
          {availablePresentations.map(pres => (
            <label key={pres} className="flex items-center gap-2.5 text-sm text-zinc-700 hover:text-zinc-950 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedPresentations.includes(pres)}
                onChange={() => toggleFilter(pres, selectedPresentations, setSelectedPresentations)}
                className="w-4 h-4 rounded border-zinc-300 text-[#FF3B1D] accent-[#FF3B1D] cursor-pointer"
              />
              {pres}
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="catalogo"
      data-theme="light"
      className="py-16 sm:py-20 lg:py-24 bg-white border-y border-zinc-200/80 text-zinc-950"
    >
      <SectionReveal className="max-w-container mx-auto w-full px-4 sm:px-6 lg:px-12" amount={0.1}>

        {/* Encabezado de Tienda */}
        <RevealItem className="mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-[2rem] font-semibold tracking-section text-zinc-950">
            Catálogo de Productos
          </h2>
          <p className="mt-2 text-zinc-600 text-sm sm:text-base max-w-2xl">
            Encuentra pinturas, barnices, primers, pulituras, abrasivos y herramientas para tu taller.
          </p>
        </RevealItem>

        {/* Estructura en Dos Columnas: Sidebar Desktop + Grilla */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">

          {/* ── Columna Izquierda: Panel Lateral de Filtros (solo escritorio) ── */}
          <aside className="hidden lg:block lg:col-span-1 bg-white border border-zinc-200/90 rounded-2xl p-5 sticky top-24 shadow-sm">
            <div className="flex items-center justify-between border-b border-zinc-200/80 pb-3.5 mb-5">
              <h3 className="text-sm font-bold text-zinc-950 tracking-tight">Filtros</h3>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-xs font-medium text-[#FF3B1D] hover:underline"
                >
                  Limpiar filtros
                </button>
              )}
            </div>
            {filterGroupsContent}
          </aside>

          {/* ── Columna Derecha: Controles + Grilla + Paginación ── */}
          <div className="lg:col-span-3">

            {/* Barra de Búsqueda */}
            <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between bg-zinc-50 border border-zinc-200/90 p-2.5 sm:p-3 rounded-2xl mb-3 lg:mb-6">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Buscar producto, marca, código OEM..."
                  className="w-full h-11 lg:h-10 pl-10 pr-9 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#FF3B1D]/60 focus:outline-none transition-colors duration-200"
                />
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setPage(1);
                    }}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 transition-colors"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Desktop: contador + Ordenar */}
              <div className="hidden lg:flex items-center justify-end gap-3 shrink-0">
                <span className="text-xs font-mono text-zinc-500 whitespace-nowrap">
                  {filtered.length} {filtered.length === 1 ? 'producto encontrado' : 'productos encontrados'}
                </span>

                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Ordenar productos"
                  className="h-10 px-3.5 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-800 cursor-pointer focus:border-[#FF3B1D]/60 focus:outline-none transition-colors"
                >
                  <option value="featured">Ordenar por: Destacados</option>
                  <option value="price-asc">Menor precio</option>
                  <option value="price-desc">Mayor precio</option>
                  <option value="alpha">A - Z</option>
                </select>
              </div>
            </div>

            {/* Barra de Filtros Móvil (< 1024px) */}
            <div className="flex lg:hidden items-center justify-between gap-2 mb-4">
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex items-center gap-2 h-10 px-3.5 rounded-xl border border-zinc-200 bg-white text-xs font-semibold text-zinc-900 shadow-sm hover:border-[#FF3B1D]/50 transition-colors"
              >
                <SlidersHorizontal size={14} className="text-[#FF3B1D]" />
                Filtros {activeFilterCount > 0 ? `(${activeFilterCount} activos)` : ''}
              </button>

              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setPage(1);
                }}
                aria-label="Ordenar productos"
                className="h-10 px-3 rounded-xl bg-white border border-zinc-200 text-xs font-medium text-zinc-800 shadow-sm focus:border-[#FF3B1D]/60 focus:outline-none"
              >
                <option value="featured">Ordenar: Destacados</option>
                <option value="price-asc">Menor precio</option>
                <option value="price-desc">Mayor precio</option>
                <option value="alpha">A - Z</option>
              </select>
            </div>

            {/* Grilla Estricta de 2 Columnas en Móvil / 3 en Escritorio */}
            {paginatedProducts.length > 0 ? (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
                  {paginatedProducts.map((product, index) => {
                    const isWideImage =
                      product.id === 'prod-ig-05' ||
                      product.id === 'prod-ig-06' ||
                      product.id === 'prod-ig-08' ||
                      product.id === 'prod-ig-09';

                    return (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, ease: REVEAL_EASE, delay: Math.min(index * 0.035, 0.2) }}
                        className="group bg-white border border-zinc-200/90 rounded-2xl sm:rounded-3xl p-3 sm:p-5 flex flex-col justify-between shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                      >
                        {/* Categoría superior sutil */}
                        <div>
                          <span className="block text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-400 truncate">
                            {product.category}
                          </span>
                        </div>

                        {/* Imagen centrada, limpia y sin fondos ni sombras cuadradas */}
                        <div className="h-28 sm:h-52 lg:h-[260px] w-full flex items-center justify-center overflow-hidden my-2.5 sm:my-1 bg-white">
                          <img
                            src={product.image}
                            alt={product.name}
                            className={
                              isWideImage
                                ? 'w-[94%] h-auto max-h-24 sm:max-h-[210px] object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105'
                                : 'w-full h-full object-contain mix-blend-multiply scale-[1.1] sm:scale-[1.2] transition-transform duration-300 group-hover:scale-[1.18] sm:group-hover:scale-[1.25]'
                            }
                          />
                        </div>

                        {/* Título, presentación, precio y Añadir */}
                        <div className="relative z-10">
                          <h3 className="text-xs sm:text-lg font-bold text-zinc-950 line-clamp-2 sm:line-clamp-1 leading-snug mt-0.5">
                            {product.name}
                          </h3>
                          <p className="text-[11px] sm:text-xs text-zinc-500 mt-0.5 mb-2.5 sm:mb-4 truncate">
                            {product.brand} • {product.presentation}
                          </p>

                          <div className="flex items-center justify-between gap-1 pt-1">
                            <span className="text-sm sm:text-xl font-extrabold text-zinc-950 tracking-tight">
                              ${product.price.toFixed(2)}
                            </span>
                            <button
                              onClick={() =>
                                onAddToCart({
                                  id: product.id,
                                  name: `${product.name} (${product.brand})`,
                                  price: product.price,
                                  volume: product.presentation,
                                })
                              }
                              className="rounded-full px-3 py-1 sm:px-5 sm:py-2 text-[11px] sm:text-xs font-semibold bg-[#FF3B1D] hover:bg-[#E03016] text-white transition-colors shrink-0"
                            >
                              Añadir
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Paginación Compacta Centrada */}
                {totalPages > 1 && (
                  <div className="mt-8 sm:mt-10 flex flex-col items-center gap-2.5">
                    <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5">
                      <button
                        onClick={() => setPage(p => Math.max(1, p - 1))}
                        disabled={currentPage <= 1}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-3 rounded-lg border border-zinc-200 bg-white text-xs font-medium text-zinc-700 hover:border-zinc-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        <ChevronLeft size={13} />
                        Anterior
                      </button>

                      {pageNumbers.map((num, idx) =>
                        num === '...' ? (
                          <span key={`dots-${idx}`} className="px-1.5 text-xs text-zinc-400">
                            ...
                          </span>
                        ) : (
                          <button
                            key={num}
                            onClick={() => setPage(num)}
                            className={`min-w-[28px] h-7 sm:w-8 sm:h-8 px-2 rounded-lg text-xs font-semibold transition-colors ${
                              num === currentPage
                                ? 'bg-[#FF3B1D] text-white shadow-sm'
                                : 'bg-white border border-zinc-200 text-zinc-700 hover:border-zinc-300'
                            }`}
                          >
                            {num}
                          </button>
                        )
                      )}

                      <button
                        onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                        disabled={currentPage >= totalPages}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-3 rounded-lg border border-zinc-200 bg-white text-xs font-medium text-zinc-700 hover:border-zinc-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        Siguiente
                        <ChevronRight size={13} />
                      </button>
                    </div>

                    <p className="text-[11px] sm:text-xs font-mono text-zinc-500">
                      Mostrando {startItem} - {endItem} de {filtered.length} productos
                    </p>
                  </div>
                )}
              </>
            ) : (
              <div className="py-16 px-6 rounded-2xl bg-zinc-50 border border-dashed border-zinc-300 text-center flex flex-col items-center justify-center gap-3">
                <p className="text-base font-semibold text-zinc-950">
                  No encontramos artículos que coincidan con tus filtros
                </p>
                <p className="text-sm text-zinc-600 max-w-md">
                  Prueba con otro término de búsqueda o limpia los filtros para ver todo el catálogo.
                </p>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-btn bg-[#FF3B1D] hover:bg-[#E03016] text-white text-sm font-semibold transition-colors duration-200"
                  >
                    <RotateCcw size={14} />
                    Limpiar filtros
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </SectionReveal>

      {/* ── Drawer / Modal de Filtros Móvil ── */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-[70] bg-black/50 lg:hidden"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.3, ease: REVEAL_EASE }}
              data-lenis-prevent
              className="fixed inset-x-0 bottom-0 z-[71] max-h-[85vh] flex flex-col rounded-t-3xl bg-white border-t border-zinc-200 shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-200">
                <h3 className="text-base font-bold text-zinc-950">Filtros</h3>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Cerrar filtros"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-500 hover:bg-zinc-100"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-4">
                {filterGroupsContent}
              </div>

              <div className="px-5 py-4 border-t border-zinc-200 flex items-center gap-3 bg-white">
                <button
                  onClick={clearFilters}
                  className="flex-1 h-11 rounded-xl border border-zinc-200 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
                >
                  Limpiar
                </button>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="flex-1 h-11 rounded-xl bg-[#FF3B1D] hover:bg-[#E03016] text-white text-sm font-semibold"
                >
                  Aplicar filtros
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
