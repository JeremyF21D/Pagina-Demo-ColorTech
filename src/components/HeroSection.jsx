import { ArrowRight } from 'lucide-react';
import { SectionReveal, RevealItem } from './SectionReveal';
import HeroLogoAnimation from './HeroLogoAnimation';
import HeroAmbientParticles from './HeroAmbientParticles';

export default function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-0 lg:min-h-screen flex flex-col justify-center bg-canvas overflow-hidden"
    >
      {/* ── Ambient dark studio lighting ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 60% at 74% 48%, rgba(255,59,29,0.10) 0%, rgba(255,59,29,0.03) 38%, transparent 72%)',
        }}
      />

      {/* ── Left-side contrast protection veil (desktop) ── */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, #08080A 22%, rgba(8,8,10,0.86) 46%, transparent 76%)',
        }}
      />

      {/* ── Bottom edge fade ── */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-24 z-[1] pointer-events-none"
        style={{
          background: 'linear-gradient(to top, #08080A, transparent)',
        }}
      />

      {/* ── Full-banner ambient particles behind text & 3D logo ── */}
      <HeroAmbientParticles />

      {/* ── Foreground content: 2 columnas en todas las pantallas (texto izquierda / logo 3D derecha) ── */}
      <div className="relative z-10 max-w-container mx-auto w-full px-4 sm:px-6 md:px-8 lg:px-12 pt-24 pb-12 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-12 items-center gap-3 sm:gap-6 md:gap-8 lg:gap-12">
          {/* Columna Izquierda */}
          <SectionReveal
            className="col-span-1 md:col-span-6 min-w-0 flex flex-col items-start text-left gap-3 md:gap-5 max-w-xl"
            amount={0.18}
          >
            <RevealItem>
              <h1 className="text-[1.45rem] sm:text-3xl md:text-4xl lg:text-[3.5rem] font-extrabold lg:font-bold tracking-tight lg:tracking-display leading-[1.1] text-white">
                El arte del color.
              </h1>
              <p className="mt-2 sm:mt-3 text-[11px] sm:text-sm md:text-base font-medium text-white/90 tracking-tight">
                «Mezclamos tintas, mezclamos ideas — Innovando con tecnología»
              </p>
            </RevealItem>

            <RevealItem>
              <p className="text-txt-secondary text-[11px] sm:text-sm md:text-base lg:text-lg leading-relaxed max-w-lg">
                Especialistas en igualación de tintas automotrices y distribución de insumos para talleres de latonería, pintura y detailing. Todo lo que necesitas para lograr acabados de fábrica, disponible en tienda y listo para despachar.
              </p>
            </RevealItem>

            <RevealItem>
              <div className="flex flex-row items-center gap-2 sm:gap-3 pt-1 sm:pt-2">
                <a
                  href="#oem"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-2 text-[11px] whitespace-nowrap sm:px-6 sm:py-3 sm:text-sm rounded-lg sm:rounded-btn bg-accent hover:bg-accent-hover text-white font-semibold transition-colors duration-200"
                >
                  Explorar Colores
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2} />
                </a>
                <a
                  href="#catalogo"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-2 text-[11px] whitespace-nowrap sm:px-6 sm:py-3 sm:text-sm rounded-lg sm:rounded-btn border border-[rgba(255,255,255,0.16)] text-white font-semibold hover:bg-surface-int transition-colors duration-200"
                >
                  Ver Catálogo
                </a>
              </div>
            </RevealItem>
          </SectionReveal>

          {/* Columna Derecha */}
          <div className="col-span-1 md:col-span-6 min-w-0 flex items-center justify-center">
            <HeroLogoAnimation />
          </div>
        </div>
      </div>
    </section>
  );
}
