import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SectionReveal, RevealItem } from './SectionReveal';

const ease = [0.16, 1, 0.3, 1];
const GIF_DURATION = 4800;

export default function HeroSection() {
  const videoRef = useRef(null);
  const [videoStarted, setVideoStarted] = useState(false);
  const [useGifFallback, setUseGifFallback] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);

  // Intenta reproducir el video; si iOS lo bloquea (Modo Ahorro de Batería), desmonta <video> y usa el GIF animado
  useEffect(() => {
    if (videoEnded || useGifFallback) return;
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setVideoStarted(true);
        })
        .catch(() => {
          setUseGifFallback(true);
        });
    }
  }, [videoEnded, useGifFallback]);

  // Si está en modo GIF fallback (iOS ahorro de batería), al terminar su duración pasa al logo estático
  useEffect(() => {
    if (!useGifFallback || videoEnded) return;
    const timer = setTimeout(() => {
      setVideoEnded(true);
    }, GIF_DURATION);
    return () => clearTimeout(timer);
  }, [useGifFallback, videoEnded]);

  return (
    <section
      id="inicio"
      className="relative min-h-[75vh] lg:min-h-screen flex flex-col justify-center bg-canvas overflow-hidden"
    >
      {/* ── Full-bleed background: video / GIF fallback (1 sola vez) → logo estático ── */}
      <div className="block absolute inset-0 w-full h-full pointer-events-none">
        <AnimatePresence mode="wait">
          {videoEnded ? (
            <motion.img
              key="static-logo"
              src="/logo-colortech.jpg"
              alt="ColorTech"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.95 }}
              transition={{ duration: 0.7, ease }}
              className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-[13%] w-[300px] sm:w-[360px] lg:w-[440px] aspect-square rounded-full object-cover mix-blend-lighten"
            />
          ) : useGifFallback ? (
            <motion.img
              key="gif-fallback"
              src="/hero-animation.gif"
              alt=""
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease }}
              className="absolute inset-0 lg:inset-y-0 lg:right-0 lg:left-auto w-full lg:w-[68%] h-full object-cover lg:object-contain object-center mix-blend-lighten"
            />
          ) : (
            <motion.div
              key="video-layer"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease }}
              className="absolute inset-0 lg:inset-y-0 lg:right-0 lg:left-auto w-full lg:w-[68%] h-full"
            >
              <video
                ref={videoRef}
                src="/hero-animation.mp4"
                autoPlay
                muted
                playsInline
                preload="auto"
                controls={false}
                disablePictureInPicture
                onPlaying={() => setVideoStarted(true)}
                onEnded={() => setVideoEnded(true)}
                className={`w-full h-full object-cover lg:object-contain object-center mix-blend-lighten pointer-events-none select-none transition-opacity duration-300 ${
                  videoStarted ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Mobile dark translucent overlay for high text contrast ── */}
      <div className="absolute inset-0 z-[1] pointer-events-none bg-black/60 lg:bg-transparent" />

      {/* ── Left-side gradient veil (desktop) ── */}
      <div
        className="hidden lg:block absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: 'linear-gradient(to right, #08080A 18%, rgba(8,8,10,0.80) 45%, transparent 78%)',
        }}
      />

      {/* ── Bottom edge fade ── */}
      <div
        className="absolute bottom-0 inset-x-0 h-24 z-[1] pointer-events-none"
        style={{
          background: 'linear-gradient(to top, #08080A, transparent)',
        }}
      />

      {/* ── Foreground content ── */}
      <div className="relative z-10 max-w-container mx-auto w-full px-5 pt-24 pb-12 text-center lg:text-left lg:px-12 lg:py-20">
        <SectionReveal className="flex flex-col gap-5 max-w-xl mx-auto lg:mx-0" amount={0.18}>
          <RevealItem>
            <h1 className="text-4xl lg:text-[3.5rem] font-extrabold lg:font-bold tracking-tight lg:tracking-display leading-[1.1] text-white">
              El arte del color.
            </h1>
            <p className="mt-3 text-sm sm:text-base font-medium text-[#FF3B1D]/90 lg:text-white/90 tracking-tight">
              «Mezclamos tintas, mezclamos ideas — Innovando con tecnología»
            </p>
          </RevealItem>

          <RevealItem>
            <p className="text-txt-secondary text-sm sm:text-base lg:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">
              Especialistas en igualación de tintas automotrices y distribución de insumos para talleres de latonería, pintura y detailing. Todo lo que necesitas para lograr acabados de fábrica, disponible en tienda y listo para despachar.
            </p>
          </RevealItem>

          <RevealItem>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="#oem"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 lg:py-3 rounded-xl lg:rounded-btn bg-accent hover:bg-accent-hover text-white text-sm font-semibold transition-colors duration-200"
              >
                Explorar Colores
                <ArrowRight size={16} strokeWidth={2} />
              </a>
              <a
                href="#catalogo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 lg:py-3 rounded-xl lg:rounded-btn border border-[rgba(255,255,255,0.16)] text-white text-sm font-semibold hover:bg-surface-int transition-colors duration-200"
              >
                Ver Catálogo
              </a>
            </div>
          </RevealItem>
        </SectionReveal>
      </div>
    </section>
  );
}
