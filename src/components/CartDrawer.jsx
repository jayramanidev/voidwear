import React, { useEffect, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import LiquidGlassButton from './LiquidGlassButton';
import LiquidGlassCard from './LiquidGlassCard';

const CartDrawer = () => {
  const { isCartOpen, closeCart, cartItems, cartTotal, cartCount, updateQty, removeFromCart } = useCart();
  const navigate = useNavigate();
  const filterId = `drawerLiquidGlass-${useId().replace(/:/g, '')}`;

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') closeCart();
    };
    if (isCartOpen) {
      window.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'auto';
    };
  }, [isCartOpen, closeCart]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black z-[90] cursor-pointer"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ 
              x: "100%", 
              transition: { duration: 0.22, ease: [0.4, 0, 1, 1] } 
            }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full md:w-[420px] z-[100] flex flex-col bg-[rgba(8,8,8,0.92)] border-l border-white/20 shadow-[inset_1px_0_0_rgba(255,255,255,0.08)]"
          >
            {/* Hidden SVG Filter for LiquidGlass */}
            <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
              <defs>
                <filter id={filterId} colorInterpolationFilters="sRGB">
                  <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="18" xChannelSelector="R" yChannelSelector="G" />
                </filter>
              </defs>
            </svg>

            {/* Hardware-accelerated backdrop distortion */}
            <div 
              className="absolute inset-0 z-0 pointer-events-none"
              style={{
                backdropFilter: `url(#${filterId})`,
                WebkitBackdropFilter: `url(#${filterId})`,
              }}
            />

            {/* Drawer Header */}
            <div className="relative z-10 flex items-center justify-between px-6 py-6 border-b border-white/10">
              <div className="flex items-center space-x-3">
                <h2 className="font-bebas text-2xl tracking-wide text-bone">YOUR BAG</h2>
                <span className="font-space text-[11px] text-[#B8FF44]">({cartCount} ITEMS)</span>
              </div>
              <button onClick={closeCart} className="text-bone/60 hover:text-white transition-colors outline-none pb-1">
                <span className="material-symbols-outlined text-3xl">close</span>
              </button>
            </div>

            {/* Drawer Content Area */}
            <div className="relative z-10 flex-grow overflow-y-auto px-6 py-6 custom-scrollbar">
              {cartItems.length === 0 ? (
                /* Empty State */
                <div className="h-full flex flex-col items-center justify-center text-center -mt-10">
                  <h3 className="font-bebas text-4xl tracking-widest text-bone mb-2">YOUR VOID IS EMPTY.</h3>
                  <p className="font-dm text-xs text-bone/40 mb-8">Add something.</p>
                  <LiquidGlassButton 
                    onClick={() => { closeCart(); navigate('/shop'); }}
                    className="px-8"
                  >
                    SHOP NOW
                  </LiquidGlassButton>
                </div>
              ) : (
                /* Cart Items List */
                <div className="space-y-4">
                  {cartItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04 }}
                    >
                      <LiquidGlassCard className="p-3 rounded-xl flex items-center shadow-lg">
                        {/* Image Placeholder */}
                        <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center border border-white/5">
                          {item.img ? (
                            <img src={item.img} alt={item.name} className="w-full h-full object-cover grayscale" />
                          ) : (
                            <span className="material-symbols-outlined text-bone/20 text-[20px]">image</span>
                          )}
                        </div>

                        {/* Item Details */}
                        <div className="ml-4 flex-grow flex flex-col justify-between h-full">
                          <div className="flex justify-between items-start">
                            <h4 className="font-dm text-[13px] text-bone uppercase leading-tight pr-4">{item.name}</h4>
                            <button onClick={() => removeFromCart(item.id)} className="text-bone/40 hover:text-error transition-colors">
                              <span className="material-symbols-outlined text-[16px]">close</span>
                            </button>
                          </div>
                          <span className="font-space text-[10px] text-bone/40 tracking-widest mb-2 block">{item.size || 'OS'}</span>
                          
                          <div className="flex items-center justify-between">
                            {/* Stepper */}
                            <div className="flex items-center space-x-3 bg-white/5 rounded-full px-2 py-1 border border-white/10">
                              <button onClick={() => updateQty(item.id, item.qty - 1)} className="text-bone/60 hover:text-white transition-colors">
                                <span className="material-symbols-outlined text-[14px]">remove</span>
                              </button>
                              <span className="font-space text-[10px] w-3 text-center text-bone">{item.qty}</span>
                              <button onClick={() => updateQty(item.id, item.qty + 1)} className="text-bone/60 hover:text-white transition-colors">
                                <span className="material-symbols-outlined text-[14px]">add</span>
                              </button>
                            </div>
                            {/* Price */}
                            <span className="font-space text-[12px] text-neon-green">${(item.price * item.qty).toFixed(2)}</span>
                          </div>
                        </div>
                      </LiquidGlassCard>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Footer Section */}
            {cartItems.length > 0 && (
              <div className="relative z-10 p-6 border-t border-white/10 bg-[rgba(10,10,10,0.6)] backdrop-blur-sm">
                
                {/* Promo Code Inline */}
                <div className="flex items-center space-x-2 mb-6">
                  <div className="flex-grow relative h-10 bg-white/5 border border-white/10 rounded-full overflow-hidden shadow-[inset_1px_1px_4px_rgba(0,0,0,0.5)]">
                    <input 
                      type="text" 
                      placeholder="ENTER CODE" 
                      className="w-full h-full bg-transparent px-4 font-space text-[11px] text-bone placeholder:text-bone/30 outline-none uppercase tracking-widest"
                    />
                  </div>
                  <button className="h-10 px-5 rounded-full bg-white/10 border border-white/20 font-space text-[10px] text-bone hover:bg-white/20 transition-colors uppercase tracking-widest">
                    APPLY
                  </button>
                </div>

                {/* Summary */}
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between font-dm text-[13px] text-bone/70">
                    <span>SUBTOTAL</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-dm text-[13px] text-bone/70">
                    <span>SHIPPING</span>
                    {cartTotal > 2999 ? (
                      <span className="text-[#B8FF44] font-space text-[12px] tracking-widest">FREE</span>
                    ) : (
                      <span>CALCULATED</span>
                    )}
                  </div>
                  <div className="flex justify-between items-end pt-4 border-t border-white/10 mt-4">
                    <span className="font-bebas text-xl text-bone tracking-wide">TOTAL</span>
                    <span className="font-space text-lg text-[#B8FF44]">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-col space-y-3">
                  <LiquidGlassButton 
                    variant="default"
                    className="w-full py-[14px]"
                    onClick={() => { closeCart(); navigate('/cart'); }}
                  >
                    VIEW FULL CART
                  </LiquidGlassButton>
                  <LiquidGlassButton 
                    variant="neon"
                    className="w-full py-[14px] bg-void-blue/20 hover:bg-void-blue/40 border-void-blue/50"
                    onClick={() => { closeCart(); navigate('/checkout'); }}
                  >
                    <span className="text-white">CHECKOUT NOW</span>
                  </LiquidGlassButton>
                </div>

              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
