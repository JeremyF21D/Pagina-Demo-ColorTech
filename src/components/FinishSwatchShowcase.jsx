import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Columns3 } from 'lucide-react';
import { SectionReveal, RevealItem } from './SectionReveal';

const STUDIO_EASE = [0.22, 1, 0.36, 1];

const CORVETTE_SWATCHES = [
  {
    id: 'blue',
    name: 'Riptide Blue Met.',
    code: 'WA135H',
    defaultSystem: 'Bicapa',
    hex: '#1B5EBF',
    price: 215,
    image: '/cars/blue.jpg',
  },
  {
    id: 'white',
    name: 'Arctic White',
    code: 'WA9567',
    defaultSystem: 'Bicapa',
    hex: '#F1F3F5',
    price: 215,
    image: '/cars/white.jpg',
  },
  {
    id: 'orange',
    name: 'Sebring Orange Candy',
    code: 'WA418C',
    defaultSystem: 'Candy Tricapa',
    hex: '#FF5514',
    price: 245,
    image: '/cars/orange.jpg',
  },
  {
    id: 'silver',
    name: 'Blade Silver Met.',
    code: 'WA636R',
    defaultSystem: 'Bicapa',
    hex: '#B8BEC6',
    price: 215,
    image: '/cars/silver.jpg',
  },
  {
    id: 'green',
    name: 'Roswell Green Met.',
    code: 'WA248K',
    defaultSystem: 'Bicapa',
    hex: '#2B6E4C',
    price: 215,
    image: '/cars/green.jpg',
  },
  {
    id: 'black',
    name: 'Black',
    code: 'WA8555',
    defaultSystem: 'Bicapa',
    hex: '#111215',
    price: 215,
    image: '/cars/black.jpg',
  },
  {
    id: 'red',
    name: 'Red Mist Metallic Candy',
    code: 'WA245F',
    defaultSystem: 'Candy Tricapa',
    hex: '#941122',
    price: 245,
    image: '/cars/red.jpg',
  },
];

const MULTI_IMAGE = '/cars/multi.jpg';

const FINISH_SYSTEMS = [
  { id: 'Bicapa', label: 'Bicapa', surcharge: 0 },
  { id: 'Tricapa', label: 'Tricapa', surcharge: 25 },
  { id: 'Candy', label: 'Candy', surcharge: 30 },
  { id: 'Mate', label: 'Mate', surcharge: 35 },
];

export default function FinishSwatchShowcase({ onAddToCart }) {
  const [splitMode, setSplitMode] = useState(true);
  const [activeColor, setActiveColor] = useState(CORVETTE_SWATCHES[0]);
  const [prevImage, setPrevImage] = useState(MULTI_IMAGE);
  const [transitionKey, setTransitionKey] = useState(0);
  const [activeSystem, setActiveSystem] = useState(FINISH_SYSTEMS[0]);

  const activeImage = splitMode ? MULTI_IMAGE : activeColor.image;

  function handleSelectColor(swatch) {
    if (!splitMode && swatch.id === activeColor.id) return;
    setPrevImage(activeImage);
    setActiveColor(swatch);
    setSplitMode(false);
    setTransitionKey(k => k + 1);

    if (swatch.defaultSystem.includes('Candy')) {
      setActiveSystem(FINISH_SYSTEMS[2]);
    } else {
      setActiveSystem(FINISH_SYSTEMS[0]);
    }
  }

  function handleToggleSplit() {
    setPrevImage(activeImage);
    setSplitMode(v => !v);
    setTransitionKey(k => k + 1);
  }

  const displayPrice = activeColor.price + (activeSystem.id === 'Bicapa' ? 0 : activeSystem.surcharge);

  return (
    <section
      id="acabados"
      className="min-h-screen py-14 lg:py-8 lg:pt-20 bg-[#08080A] text-white flex flex-col justify-center"
    >
      <SectionReveal className="max-w-container mx-auto w-full px-4 sm:px-6 lg:px-12" amount={0.18}>

        {/* ── Cabecera Técnica Compacta ── */}
        <RevealItem className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 mb-3 lg:mb-4 text-center lg:text-left">
          <div className="min-w-0">
            <h2 className="text-2xl lg:text-3xl font-semibold tracking-section text-white leading-tight">
              <span className="lg:hidden">Simulador Cromático</span>
              <span className="hidden lg:inline">Muestrario Cromático Automotriz</span>
            </h2>
            <p className="mt-1 text-txt-secondary text-xs sm:text-sm lg:truncate">
              <span className="lg:hidden font-mono text-white/90">
                {splitMode ? 'Vista Dividida (7 Franjas)' : `${activeColor.name} • Corvette Z06`}
              </span>
              <span className="hidden lg:inline">
                Evalúa cada fórmula OEM en estudio panorámico y alterna entre muestra dividida o carrocería completa.
              </span>
            </p>
          </div>

          <div className="hidden lg:flex flex-wrap items-center justify-end gap-2 shrink-0">
            <span className="font-mono text-[11px] tracking-wider uppercase px-3 py-1.5 rounded-pill border border-white/10 bg-[#121216] text-txt-secondary">
              CHEVROLET CORVETTE Z06 · 2026
            </span>
            <button
              onClick={handleToggleSplit}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-pill text-xs font-semibold border transition-all duration-200 ${
                splitMode
                  ? 'bg-[#FF3B1D] border-[#FF3B1D] text-white shadow-sm'
                  : 'bg-[#121216] border-white/15 text-white hover:border-[#FF3B1D]/60'
              }`}
            >
              <Columns3 size={13} />
              Vista Dividida (7 Franjas)
            </button>
          </div>
        </RevealItem>

        {/* ── Escenario Panorámico Compacto (16:9) ── */}
        <RevealItem className="bg-[#08080A] rounded-2xl lg:border lg:border-white/5 px-0 py-1 lg:p-5 relative overflow-hidden mb-3 lg:mb-3.5">
          {/* Resplandor ambiental radial sincronizado */}
          <div
            className="absolute inset-0 pointer-events-none transition-colors duration-1000"
            style={{
              background: splitMode
                ? 'radial-gradient(ellipse 65% 50% at 50% 55%, rgba(255,59,29,0.14) 0%, transparent 72%)'
                : `radial-gradient(ellipse 65% 50% at 50% 55%, ${activeColor.hex}36 0%, transparent 72%)`,
            }}
          />

          {/* Visor panorámico: ancho completo con scale-[1.15] en móvil */}
          <div className="aspect-[16/9] w-full lg:max-w-3xl lg:max-h-[370px] mx-auto relative overflow-hidden rounded-xl bg-[#08080A]">
            <img
              src={prevImage}
              alt=""
              aria-hidden="true"
              onError={(e) => { e.currentTarget.src = MULTI_IMAGE; }}
              className="w-full h-full object-contain scale-[1.15] sm:scale-100 lg:object-cover lg:object-[center_58%] lg:scale-100 select-none pointer-events-none"
            />

            <AnimatePresence mode="sync">
              <motion.img
                key={`${transitionKey}-${activeImage}`}
                src={activeImage}
                alt={splitMode ? 'Vista dividida 7 franjas Corvette Z06' : `Corvette Z06 ${activeColor.name}`}
                onError={(e) => { e.currentTarget.src = MULTI_IMAGE; }}
                initial={{ clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)' }}
                animate={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
                transition={{ duration: 1.15, ease: STUDIO_EASE }}
                className="absolute inset-0 w-full h-full object-contain scale-[1.15] sm:scale-100 lg:object-cover lg:object-[center_58%] lg:scale-100 select-none pointer-events-none"
              />
            </AnimatePresence>

            {splitMode && (
              <div className="absolute inset-0 z-20 grid grid-cols-7">
                {CORVETTE_SWATCHES.map(swatch => (
                  <button
                    key={swatch.id}
                    onClick={() => handleSelectColor(swatch)}
                    aria-label={`Pintar en ${swatch.name}`}
                    className="h-full cursor-pointer group relative focus:outline-none"
                  >
                    <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity font-mono text-[10px] px-2 py-0.5 rounded bg-[#08080A]/90 text-white whitespace-nowrap border border-white/15">
                      {swatch.name}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </RevealItem>

        {/* ── Dock Inferior Compacto de Selección y Compra ── */}
        <RevealItem className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[#121216] p-3.5">

          {/* Móvil: Muestras circulares en una sola fila horizontal */}
          <div className="flex lg:hidden justify-center gap-2.5 py-1">
            {CORVETTE_SWATCHES.map(swatch => {
              const isSelected = !splitMode && activeColor.id === swatch.id;
              return (
                <button
                  key={swatch.id}
                  onClick={() => handleSelectColor(swatch)}
                  aria-label={swatch.name}
                  className={`w-8 h-8 rounded-full transition-all duration-200 ring-2 ${
                    isSelected
                      ? 'ring-[#FF3B1D] scale-110'
                      : 'ring-white/15 hover:ring-white/40'
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
              );
            })}
          </div>

          {/* Escritorio: 7 Swatches compactos */}
          <div className="hidden lg:grid grid-cols-7 gap-2">
            {CORVETTE_SWATCHES.map(swatch => {
              const isSelected = !splitMode && activeColor.id === swatch.id;
              return (
                <button
                  key={swatch.id}
                  onClick={() => handleSelectColor(swatch)}
                  className={`group text-left p-2 rounded-xl border transition-all duration-200 ${
                    isSelected
                      ? 'border-[#FF3B1D] bg-[#1A1A20] ring-1 ring-[#FF3B1D]/30'
                      : 'border-[rgba(255,255,255,0.08)] bg-[#08080A] hover:border-white/25'
                  }`}
                >
                  <div
                    className="w-full h-2.5 rounded-md mb-1.5 ring-1 ring-white/15"
                    style={{
                      background: `linear-gradient(135deg, ${swatch.hex} 0%, ${swatch.hex}dd 55%, rgba(255,255,255,0.22) 72%, ${swatch.hex} 100%)`,
                    }}
                  />
                  <p className="text-xs font-semibold text-white truncate leading-tight">{swatch.name}</p>
                  <p className="text-[10px] font-mono text-txt-tertiary mt-0.5 truncate">
                    {swatch.code}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Barra de acción inferior compacta */}
          <div className="mt-3 pt-3 border-t border-[rgba(255,255,255,0.08)] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-col lg:flex-row lg:items-center gap-3">
              <div className="hidden lg:flex items-center gap-2.5">
                <span
                  className="w-3.5 h-3.5 rounded-full ring-1 ring-white/25 shrink-0"
                  style={{ backgroundColor: activeColor.hex }}
                />
                <div className="leading-tight">
                  <p className="text-xs sm:text-sm font-semibold text-white">
                    {splitMode ? 'Vista Muestra Dividida (7 Tonos)' : activeColor.name}
                  </p>
                  <p className="text-[11px] font-mono text-txt-secondary">
                    OEM {activeColor.code} • {activeColor.defaultSystem}
                  </p>
                </div>
              </div>

              <div className="hidden lg:block h-6 w-px bg-white/10" />

              {/* Selector rápido de sistema */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5">
                {FINISH_SYSTEMS.map(sys => (
                  <button
                    key={sys.id}
                    onClick={() => setActiveSystem(sys)}
                    className={`py-1.5 px-3 rounded-pill text-xs font-medium transition-all duration-200 ${
                      activeSystem.id === sys.id
                        ? 'bg-white text-[#08080A] font-semibold'
                        : 'border border-[rgba(255,255,255,0.08)] text-txt-secondary hover:text-white hover:border-white/25'
                    }`}
                  >
                    {sys.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between lg:justify-end gap-3 pt-2.5 border-t border-white/10 lg:border-0 lg:pt-0">
              <span className="text-xs font-mono text-txt-secondary">
                1 L • <span className="text-white font-bold text-base lg:text-sm">${displayPrice}</span>
              </span>

              <button
                onClick={() =>
                  onAddToCart?.({
                    id: `${activeColor.id}-${activeSystem.id}`,
                    name: `${activeColor.name} (${activeColor.code}) • ${activeSystem.label}`,
                    price: displayPrice,
                    volume: '1 L',
                  })
                }
                className="inline-flex items-center justify-center gap-1.5 py-2 px-4 rounded-full lg:rounded-btn bg-[#FF3B1D] hover:bg-[#E02E12] text-white text-xs sm:text-sm font-semibold transition-colors duration-200 shrink-0"
              >
                <Plus size={15} strokeWidth={2.2} />
                <span className="lg:hidden">Añadir al carrito</span>
                <span className="hidden lg:inline">Añadir fórmula al carrito</span>
              </button>
            </div>
          </div>
        </RevealItem>
      </SectionReveal>
    </section>
  );
}
