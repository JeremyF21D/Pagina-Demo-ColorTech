import { MapPin, Clock, MessageCircle, ArrowUpRight } from 'lucide-react';
import { SectionReveal, RevealItem } from './SectionReveal';

function InstagramIcon({ size = 14, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const QUICK_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Buscador OEM', href: '#oem' },
  { label: 'Acabados', href: '#acabados' },
  { label: 'Catálogo', href: '#catalogo' },
];

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Calle+18+Sierra+Maestra+entre+Avenidas+8+y+9+Centro+Clinico+Medisur+San+Francisco+Zulia';

export default function Footer() {
  return (
    <footer id="contacto" className="bg-[#08080A] border-t border-white/10 text-white">
      <SectionReveal className="max-w-container mx-auto px-5 lg:px-12 py-8 lg:py-10" amount={0.18}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">

          {/* Columna 1 — Marca & Redes */}
          <RevealItem className="space-y-3">
            <a href="#inicio" className="inline-block text-lg font-bold tracking-wide text-white">
              COLOR<span className="text-[#FF3B1D]">TECH</span>
            </a>
            <p className="text-xs sm:text-sm text-txt-secondary leading-relaxed max-w-xs">
              Pinturas y recubrimientos automotrices con igualación OEM de alta precisión.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="https://instagram.com/colortechsfco"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-btn bg-[#121216] border border-white/10 text-xs font-medium text-txt-secondary hover:text-white hover:border-[#FF3B1D]/50 transition-colors duration-200"
              >
                <InstagramIcon size={14} className="text-[#FF3B1D]" />
                @colortechsfco
              </a>

              <a
                href="https://wa.me/?text=Hola%20ColorTech%2C%20quisiera%20informaci%C3%B3n%20sobre%20una%20f%C3%B3rmula%20OEM."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-btn bg-[#FF3B1D]/10 border border-[#FF3B1D]/30 text-xs font-medium text-[#FF3B1D] hover:bg-[#FF3B1D] hover:text-white transition-colors duration-200"
              >
                <MessageCircle size={14} />
                WhatsApp
              </a>
            </div>
          </RevealItem>

          {/* Columna 2 — Ubicación Física */}
          <RevealItem className="space-y-2.5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-label text-txt-tertiary">
              UBICACIÓN
            </p>
            <div className="flex items-start gap-2 text-xs sm:text-sm text-txt-secondary leading-relaxed">
              <MapPin size={15} className="text-[#FF3B1D] mt-0.5 shrink-0" strokeWidth={1.8} />
              <div>
                <p className="text-white/90">
                  Calle #18 Sierra Maestra, entre Avenidas 8 y 9, diagonal al Centro Clínico Medisur
                </p>
                <p className="text-xs text-txt-tertiary mt-0.5">San Francisco, Edo. Zulia</p>
              </div>
            </div>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#FF3B1D] hover:underline pt-0.5"
            >
              Abrir ubicación en GPS / Google Maps →
              <ArrowUpRight size={12} />
            </a>
          </RevealItem>

          {/* Columna 3 — Horario de Atención */}
          <RevealItem className="space-y-2.5">
            <div className="flex items-center gap-2.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-label text-txt-tertiary">
                HORARIO
              </p>
              <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-pill bg-[#FF3B1D]/15 text-[#FF3B1D] border border-[#FF3B1D]/30">
                OPEN • LUN – VIE
              </span>
            </div>
            <div className="flex items-start gap-2 text-xs sm:text-sm">
              <Clock size={15} className="text-[#FF3B1D] mt-0.5 shrink-0" strokeWidth={1.8} />
              <div>
                <p className="text-white/90 font-medium">Lunes a Viernes: 8:00 AM – 5:00 PM</p>
                <p className="text-xs text-txt-tertiary mt-0.5">Sábados y Domingos: Cerrado</p>
              </div>
            </div>
          </RevealItem>
        </div>

        {/* Barra inferior muy fina */}
        <div className="pt-5 mt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-txt-tertiary">
            © 2026 ColorTech. Todos los derechos reservados.
          </p>
          <ul className="flex flex-wrap items-center gap-5">
            {QUICK_LINKS.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs text-txt-tertiary hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </SectionReveal>
    </footer>
  );
}
