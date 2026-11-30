import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingCart, Send, CheckCircle } from 'lucide-react';
import { useState } from 'react';

const ease = [0.16, 1, 0.3, 1];

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQty, onRemove, onClear }) {
  const [submitted, setSubmitted] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  function handleSubmit() {
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClear();
      onClose();
    }, 2400);
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-black/50"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease }}
            className="fixed right-0 top-0 bottom-0 z-[61] w-full max-w-md flex flex-col border-l border-[rgba(255,255,255,0.08)]"
            style={{ backgroundColor: 'rgba(18,18,22,0.96)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 h-16 border-b border-[rgba(255,255,255,0.08)] shrink-0">
              <div className="flex items-center gap-2.5">
                <ShoppingCart size={18} className="text-accent" />
                <h2 className="text-base font-semibold text-white">Carrito</h2>
                <span className="text-xs text-txt-tertiary font-mono">({cart.length})</span>
              </div>
              <button onClick={onClose} aria-label="Cerrar carrito"
                      className="w-9 h-9 rounded-btn flex items-center justify-center text-txt-secondary hover:text-white hover:bg-surface-int transition-colors duration-200">
                <X size={18} />
              </button>
            </div>

            {/* Items */}
            <div data-lenis-prevent className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
              {cart.length === 0 && !submitted && (
                <div className="flex flex-col items-center justify-center h-full text-center gap-3">
                  <ShoppingCart size={36} className="text-txt-tertiary" strokeWidth={1} />
                  <p className="text-sm text-txt-tertiary">Tu carrito está vacío.</p>
                </div>
              )}

              <AnimatePresence>
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center h-full text-center gap-4"
                  >
                    <CheckCircle size={48} className="text-accent" strokeWidth={1.5} />
                    <div>
                      <p className="text-lg font-semibold text-white">Cotización enviada</p>
                      <p className="text-sm text-txt-secondary mt-1">Nuestro equipo te contactará en menos de 2 horas.</p>
                    </div>
                  </motion.div>
                ) : (
                  cart.map(item => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.25, ease }}
                      className="flex items-start gap-4 p-4 rounded-card bg-canvas border border-[rgba(255,255,255,0.08)]"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-white truncate">{item.name}</p>
                        <p className="text-xs text-txt-tertiary font-mono mt-0.5">{item.volume}</p>
                        <p className="text-sm font-bold text-white mt-2">${item.price * item.qty}</p>
                      </div>

                      {/* Quantity controls */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button onClick={() => item.qty <= 1 ? onRemove(item.id) : onUpdateQty(item.id, item.qty - 1)}
                                aria-label="Reducir cantidad"
                                className="w-8 h-8 rounded-btn border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-txt-secondary hover:text-white hover:border-[rgba(255,255,255,0.16)] transition-colors duration-200">
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-mono text-white">{item.qty}</span>
                        <button onClick={() => onUpdateQty(item.id, item.qty + 1)}
                                aria-label="Aumentar cantidad"
                                className="w-8 h-8 rounded-btn border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-txt-secondary hover:text-white hover:border-[rgba(255,255,255,0.16)] transition-colors duration-200">
                          <Plus size={14} />
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {cart.length > 0 && !submitted && (
              <div className="border-t border-[rgba(255,255,255,0.08)] px-6 py-5 space-y-4 shrink-0">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-txt-secondary">Subtotal</span>
                  <span className="text-xl font-bold text-white">${subtotal}</span>
                </div>
                <button
                  onClick={handleSubmit}
                  className="w-full h-12 rounded-btn bg-accent hover:bg-accent-hover text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors duration-200"
                >
                  <Send size={16} strokeWidth={2} />
                  Enviar Cotización
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
