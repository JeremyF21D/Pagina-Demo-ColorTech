import { useState, useCallback, useRef, useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import OemColorFinder from './components/OemColorFinder';
import FinishSwatchShowcase from './components/FinishSwatchShowcase';
import ProductCatalog from './components/ProductCatalog';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';

const FULLSCREEN_SECTIONS = new Set(['inicio', 'acabados']);

export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [isLightNav, setIsLightNav] = useState(false);
  const lenisRef = useRef(null);

  const scrollToSection = useCallback((targetId) => {
    const cleanId = targetId.replace(/^#/, '');
    const target = document.getElementById(cleanId);
    if (!target) return;

    // Offset dinámico: 0 en secciones de pantalla completa centradas, -80 en secciones compactas/largas
    const offset = FULLSCREEN_SECTIONS.has(cleanId) ? 0 : -80;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset,
        duration: 1.35,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  // Inicialización global de Lenis + detección de sección clara bajo el Navbar
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    const checkThemeUnderNav = () => {
      const lightSections = document.querySelectorAll('[data-theme="light"]');
      let overLight = false;
      for (const section of lightSections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 48 && rect.bottom > 48) {
          overLight = true;
          break;
        }
      }
      setIsLightNav(overLight);
    };

    lenis.on('scroll', checkThemeUnderNav);
    checkThemeUnderNav();
    window.addEventListener('resize', checkThemeUnderNav);

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Intercepta todos los clics en enlaces internos (#...) para desplazamiento sedoso
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const targetId = href.slice(1);
      if (document.getElementById(targetId)) {
        e.preventDefault();
        scrollToSection(targetId);
      }
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('resize', checkThemeUnderNav);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [scrollToSection]);

  // Pausa Lenis cuando el carrito lateral está abierto
  useEffect(() => {
    if (!lenisRef.current) return;
    if (cartOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [cartOpen]);

  const addToCart = useCallback((item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setCartOpen(true);
  }, []);

  const updateQty = useCallback((id, qty) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  }, []);

  const removeItem = useCallback((id) => {
    setCart(prev => prev.filter(i => i.id !== id));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="min-h-screen overflow-x-hidden bg-canvas text-white">
      <Navbar
        cartCount={cartCount}
        isLight={isLightNav}
        onCartClick={() => setCartOpen(true)}
        onSearchClick={() => scrollToSection('oem')}
        onNavigate={(href) => scrollToSection(href)}
      />

      <main>
        <HeroSection />
        <OemColorFinder onAddToCart={addToCart} />
        <FinishSwatchShowcase onAddToCart={addToCart} />
        <ProductCatalog onAddToCart={addToCart} />
      </main>

      <Footer />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onClear={clearCart}
      />
    </div>
  );
}
