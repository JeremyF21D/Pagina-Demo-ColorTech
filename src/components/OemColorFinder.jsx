import { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, ChevronLeft, ChevronRight, Pipette } from 'lucide-react';
import { oemColors, brands, years, quickAccessColors } from '../data/paintData';
import { SectionReveal, RevealItem } from './SectionReveal';

const ease = [0.16, 1, 0.3, 1];

export default function OemColorFinder({ onAddToCart }) {
  const [query, setQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [activeColor, setActiveColor] = useState(null);
  const [page, setPage] = useState(1);
  const [direction, setDirection] = useState(1);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const detailRef = useRef(null);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const itemsPerPage = isDesktop ? 9 : 6;

  const filtered = useMemo(() => {
    return oemColors.filter(c => {
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        c.code.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.brand.toLowerCase().includes(q);
      const matchesBrand = !selectedBrand || c.brand === selectedBrand;
      const matchesYear = !selectedYear || c.year === Number(selectedYear);
      return matchesQuery && matchesBrand && matchesYear;
    });
  }, [query, selectedBrand, selectedYear]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const currentPage = Math.min(page, totalPages);

  const paginatedColors = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filtered.slice(start, start + itemsPerPage);
  }, [filtered, currentPage, itemsPerPage]);

  function handleQueryChange(val) {
    setQuery(val);
    setPage(1);
    setActiveColor(null);
  }

  function handleBrandChange(val) {
    setSelectedBrand(val);
    setPage(1);
    setActiveColor(null);
  }

  function handleYearChange(val) {
    setSelectedYear(val);
    setPage(1);
    setActiveColor(null);
  }

  function selectByCode(code) {
    setPage(1);
    if (query === code && activeColor?.code === code) {
      setQuery('');
      setActiveColor(null);
      return;
    }
    setQuery(code);
    setSelectedBrand('');
    setSelectedYear('');
    const found = oemColors.find(c => c.code === code);
    if (found) setActiveColor(found);
  }

  function goToPage(nextPage) {
    if (nextPage < 1 || nextPage > totalPages || nextPage === currentPage) return;
    setDirection(nextPage > currentPage ? 1 : -1);
    setPage(nextPage);
  }

  function handleSelectColor(color) {
    setActiveColor(color);
    // En móvil/tablet asegura que el panel de detalle sea visible sin scrollear hasta el fondo
    if (window.innerWidth < 1024) {
      setTimeout(() => {
        detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    }
  }

  return (
    <section
      id="oem"
      data-theme="light"
      className="min-h-screen py-20 lg:py-24 bg-[#F8FAFC] text-[#09090B] flex flex-col justify-center"
    >
      <SectionReveal className="max-w-container mx-auto w-full px-6 lg:px-12" amount={0.18}>

        {/* Section header */}
        <RevealItem className="mb-7">
          <h2 className="text-2xl sm:text-[2rem] font-semibold tracking-section text-[#09090B]">
            Buscador de Colores OEM
          </h2>
          <p className="mt-2 text-[#52525B] text-base max-w-2xl">
            Consulta el código de color OEM de fábrica junto al sistema completo de aplicación: fondos fosfatizantes, bases bicapa y transparentes VHS/HS/MS con recomendación de boquilla 1.4 / 1.7.
          </p>
        </RevealItem>

        {/* Controls row */}
        <RevealItem className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#52525B]" />
            <input
              type="text"
              value={query}
              onChange={e => handleQueryChange(e.target.value)}
              placeholder="Buscar código OEM, nombre o marca…"
              className="w-full h-11 pl-11 pr-4 rounded-btn bg-[#FFFFFF] border border-[#E2E8F0] shadow-sm text-sm text-[#09090B] placeholder:text-[#52525B]/70 focus:border-[#FF3B1D]/50 focus:ring-0 transition-colors duration-200 outline-none"
            />
          </div>

          <select
            value={selectedBrand}
            onChange={e => handleBrandChange(e.target.value)}
            className="h-11 px-4 rounded-btn bg-[#FFFFFF] border border-[#E2E8F0] shadow-sm text-sm text-[#09090B] cursor-pointer focus:border-[#FF3B1D]/50 outline-none transition-colors duration-200"
          >
            <option value="">Todas las marcas</option>
            {brands.map(b => <option key={b} value={b}>{b}</option>)}
          </select>

          <select
            value={selectedYear}
            onChange={e => handleYearChange(e.target.value)}
            className="h-11 px-4 rounded-btn bg-[#FFFFFF] border border-[#E2E8F0] shadow-sm text-sm text-[#09090B] cursor-pointer focus:border-[#FF3B1D]/50 outline-none transition-colors duration-200"
          >
            <option value="">Todos los años</option>
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </RevealItem>

        {/* Quick access pills + Pagination controls */}
        <RevealItem className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-2">
            {quickAccessColors.map(qc => {
              const isActive = query.toLowerCase() === qc.code.toLowerCase();
              return (
                <button
                  key={qc.code}
                  onClick={() => selectByCode(qc.code)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-pill border text-xs font-medium transition-all duration-200
                    ${isActive
                      ? 'bg-[#FF3B1D] border-[#FF3B1D] text-white shadow-sm'
                      : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#09090B] hover:border-[#FF3B1D]/50 hover:shadow-sm'}`}
                >
                  <span
                    className="w-3 h-3 rounded-full shrink-0 ring-1 ring-black/10"
                    style={{ backgroundColor: qc.hex }}
                  />
                  {qc.label}
                </button>
              );
            })}
          </div>

          {/* Horizontal carousel pagination bar */}
          <div className="flex items-center gap-3 self-end md:self-auto shrink-0">
            <span className="text-xs font-mono text-[#52525B]">
              {filtered.length} {filtered.length === 1 ? 'fórmula' : 'fórmulas'}
            </span>

            <div className="h-4 w-px bg-[#E2E8F0]" />

            <div className="flex items-center gap-2">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage <= 1}
                aria-label="Página anterior"
                className="w-8 h-8 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] shadow-sm flex items-center justify-center text-[#09090B] hover:border-[#FF3B1D]/50 disabled:opacity-35 disabled:cursor-not-allowed transition-all duration-200"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="flex items-center gap-1.5 px-1">
                {Array.from({ length: totalPages }, (_, idx) => {
                  const p = idx + 1;
                  return (
                    <button
                      key={p}
                      onClick={() => goToPage(p)}
                      aria-label={`Ir a página ${p}`}
                      className={`h-2 rounded-full transition-all duration-200 ${
                        p === currentPage
                          ? 'w-5 bg-[#FF3B1D]'
                          : 'w-2 bg-[#CBD5E1] hover:bg-[#94A3B8]'
                      }`}
                    />
                  );
                })}
              </div>

              <span className="text-xs font-mono text-[#18181B] min-w-[36px] text-center">
                {currentPage} / {totalPages}
              </span>

              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage >= totalPages}
                aria-label="Página siguiente"
                className="w-8 h-8 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] shadow-sm flex items-center justify-center text-[#09090B] hover:border-[#FF3B1D]/50 disabled:opacity-35 disabled:cursor-not-allowed transition-all duration-200"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </RevealItem>

        {/* Results grid (3x3) + sticky detail panel */}
        <RevealItem className="grid lg:grid-cols-[1fr_340px] gap-6 items-start">

          {/* Paginated color cards with horizontal slide transition */}
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`${currentPage}-${query}-${selectedBrand}-${selectedYear}`}
                custom={direction}
                initial={{ opacity: 0, x: direction * 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -28 }}
                transition={{ duration: 0.28, ease }}
                className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3"
              >
                {paginatedColors.map(c => (
                  <button
                    key={c.id}
                    onClick={() => handleSelectColor(c)}
                    className={`group text-left p-2.5 sm:p-4 rounded-card border transition-all duration-200 bg-[#FFFFFF]
                      ${activeColor?.id === c.id
                        ? 'border-[#FF3B1D] shadow-md ring-1 ring-[#FF3B1D]/20'
                        : 'border-[#E2E8F0] shadow-sm hover:border-[#FF3B1D]/50 hover:shadow-md hover:-translate-y-0.5'}`}
                  >
                    <div className="flex items-start gap-2.5 sm:gap-3.5">
                      <span
                        className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl shrink-0 ring-1 ring-black/10"
                        style={{ backgroundColor: c.hex }}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs sm:text-sm font-semibold text-[#09090B] truncate">{c.name}</p>
                        <div className="mt-1 flex items-center gap-1 flex-wrap">
                          <span className="text-[10px] sm:text-[11px] font-mono px-1.5 py-0.5 rounded bg-[#F1F5F9] text-[#18181B] font-medium">
                            {c.code}
                          </span>
                          <span className="text-[10px] sm:text-[11px] text-[#52525B] font-mono truncate">
                            {c.brand}
                          </span>
                        </div>
                        <div className="hidden sm:flex items-center gap-2 mt-2">
                          <span className="text-[11px] px-2 py-0.5 rounded-pill bg-[#F1F5F9] text-[#18181B] font-medium">
                            {c.finish}
                          </span>
                          <span className="text-[11px] font-mono text-[#52525B]">{c.hex}</span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}

                {paginatedColors.length === 0 && (
                  <div className="col-span-full py-16 text-center text-[#52525B] text-sm bg-[#FFFFFF] rounded-card border border-[#E2E8F0]">
                    No se encontraron colores con esos filtros.
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Technical detail panel (always visible on desktop right column) */}
          <div ref={detailRef} className="lg:sticky lg:top-20">
            <AnimatePresence mode="wait">
              {activeColor ? (
                <motion.div
                  key={activeColor.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease }}
                  className="rounded-card border border-[#E2E8F0] bg-[#FFFFFF] shadow-sm p-5"
                >
                  <div
                    className="w-full aspect-[16/10] rounded-xl mb-4 ring-1 ring-black/10"
                    style={{ backgroundColor: activeColor.hex }}
                  />

                  <h3 className="text-lg font-semibold text-[#09090B]">{activeColor.name}</h3>
                  <p className="text-sm text-[#52525B] mt-0.5">{activeColor.brand} · {activeColor.year}</p>

                  <div className="mt-4 space-y-2.5">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-[#52525B]">Código OEM</span>
                      <span className="font-mono px-2 py-0.5 rounded bg-[#F1F5F9] text-[#18181B] font-medium">
                        {activeColor.code}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-[#52525B]">Hexadecimal</span>
                      <span className="font-mono text-[#18181B]">{activeColor.hex}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-[#52525B]">Acabado</span>
                      <span className="text-[#09090B] font-medium">{activeColor.finish}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-[#52525B]">Dilución</span>
                      <span className="font-mono text-[#18181B]">
                        {activeColor.finish === 'Mate' ? '3:1 + Barniz Mate' : '2:1 + Catalizador'}
                      </span>
                    </div>
                    <div className="border-t border-[#E2E8F0] pt-3 flex justify-between items-center">
                      <span className="text-[#52525B] text-sm">Precio por litro</span>
                      <span className="text-xl font-bold text-[#09090B]">${activeColor.priceLiter}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onAddToCart({
                      id: activeColor.id,
                      name: `${activeColor.name} (${activeColor.code})`,
                      price: activeColor.priceLiter,
                      volume: '1 L',
                    })}
                    className="mt-5 w-full h-11 rounded-btn bg-[#FF3B1D] hover:bg-[#E02E12] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors duration-200"
                  >
                    <Plus size={16} strokeWidth={2} />
                    Añadir Fórmula al Carrito
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="empty-detail"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-card border border-dashed border-[#CBD5E1] bg-[#FFFFFF]/70 p-6 text-center flex flex-col items-center justify-center min-h-[300px]"
                >
                  <div className="w-11 h-11 rounded-full bg-[#F1F5F9] flex items-center justify-center text-[#52525B] mb-3">
                    <Pipette size={20} strokeWidth={1.6} />
                  </div>
                  <p className="text-sm font-semibold text-[#09090B]">Ficha técnica OEM</p>
                  <p className="text-xs text-[#52525B] mt-1 max-w-[220px] leading-relaxed">
                    Selecciona cualquier tarjeta de color para ver su fórmula de dilución y añadirla al carrito.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </RevealItem>
      </SectionReveal>
    </section>
  );
}
