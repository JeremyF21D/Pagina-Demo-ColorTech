import { useState } from 'react';
import { Search, ShoppingCart, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Buscador OEM', href: '#oem' },
  { label: 'Acabados', href: '#acabados' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Navbar({ cartCount = 0, onCartClick, onSearchClick, onNavigate, isLight = false }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
    setMobileOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 backdrop-blur-md transition-colors duration-300 ${
        isLight
          ? 'bg-white/85 border-b border-slate-200 text-[#09090B]'
          : 'bg-[#08080A]/80 border-b border-[rgba(255,255,255,0.08)] text-white'
      }`}
    >
      <div className="max-w-container mx-auto flex items-center justify-between h-16 px-4 lg:px-12">

        {/* Logo */}
        <a
          href="#inicio"
          onClick={(e) => handleLinkClick(e, '#inicio')}
          className="flex items-center gap-3 shrink-0"
        >
          <span className="w-9 h-9 rounded-full overflow-hidden flex items-center justify-center bg-[#FF3B1D] shrink-0">
            <img
              src="/logo-colortech.jpg"
              alt="ColorTech"
              className="w-full h-full object-cover scale-[1.18]"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          </span>
          <span className="text-lg font-bold tracking-wide">
            COLOR<span className="text-[#FF3B1D]">TECH</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => handleLinkClick(e, l.href)}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isLight
                    ? 'text-[#52525B] hover:text-[#09090B]'
                    : 'text-txt-secondary hover:text-white'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onSearchClick}
            aria-label="Buscar"
            className={`w-10 h-10 rounded-btn flex items-center justify-center transition-colors duration-200 ${
              isLight
                ? 'text-[#52525B] hover:text-[#09090B] hover:bg-slate-100'
                : 'text-txt-secondary hover:text-white hover:bg-surface-int'
            }`}
          >
            <Search size={18} strokeWidth={1.8} />
          </button>

          <button
            onClick={onCartClick}
            aria-label="Carrito"
            className={`relative w-10 h-10 rounded-btn flex items-center justify-center transition-colors duration-200 ${
              isLight
                ? 'text-[#52525B] hover:text-[#09090B] hover:bg-slate-100'
                : 'text-txt-secondary hover:text-white hover:bg-surface-int'
            }`}
          >
            <ShoppingCart size={18} strokeWidth={1.8} />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key="badge"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-0.5 -right-0.5 w-[18px] h-[18px] rounded-full bg-[#FF3B1D] text-[10px] font-bold flex items-center justify-center text-white"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menú"
            className={`lg:hidden w-10 h-10 rounded-btn flex items-center justify-center transition-colors duration-200 ${
              isLight
                ? 'text-[#52525B] hover:text-[#09090B] hover:bg-slate-100'
                : 'text-txt-secondary hover:text-white hover:bg-surface-int'
            }`}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className={`lg:hidden overflow-hidden border-t ${
              isLight
                ? 'bg-white/95 border-slate-200'
                : 'bg-[#08080A]/95 border-[rgba(255,255,255,0.08)]'
            }`}
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map(l => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => handleLinkClick(e, l.href)}
                    className={`block py-3 text-sm font-medium transition-colors duration-200 ${
                      isLight
                        ? 'text-[#52525B] hover:text-[#09090B]'
                        : 'text-txt-secondary hover:text-white'
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
