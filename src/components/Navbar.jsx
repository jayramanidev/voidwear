import React, { useState, useEffect, useId } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

const DESKTOP_LINKS = [
  { name: 'HOME', path: '/' },
  { name: 'SHOP', path: '/shop' },
  { name: 'COLLECTIONS', path: '/collections' },
  { name: 'LOOKBOOK', path: '/lookbook' }
];

const MOBILE_LINKS = [
  { name: 'HOME', path: '/' },
  { name: 'SHOP', path: '/shop' },
  { name: 'COLLECTIONS', path: '/collections' },
  { name: 'LOOKBOOK', path: '/lookbook' },
  { name: 'ACCOUNT', path: '/account' },
  { name: 'CART', path: '/cart' }
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount, openCart } = useCart();
  const location = useLocation();
  const filterId = `navbarLiquidGlass-${useId().replace(/:/g, '')}`;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu automatically on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-out`}
      >
        {/* Hidden SVG Filter for LiquidGlass Refraction */}
        <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
          <defs>
            <filter id={filterId} colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="18" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
        </svg>

        {/* Liquid Glass Underlay */}
        <div 
          className={`absolute inset-0 z-0 pointer-events-none transition-all duration-300 border-t border-white/10`}
          style={{
            backdropFilter: `url(#${filterId})`,
            WebkitBackdropFilter: `url(#${filterId})`,
            background: scrolled ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.02)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)',
            borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent'
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 h-[80px] flex items-center justify-between">
          
          {/* LEFT: Logo */}
          <Link to="/" className="font-bebas text-[28px] text-[#F0EEE8] tracking-widest pt-1 relative z-20">
            VOIDWEAR®
          </Link>

          {/* CENTER: Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-12">
            {DESKTOP_LINKS.map(link => (
              <Link 
                key={link.name} 
                to={link.path}
                className={`font-space text-[12px] uppercase tracking-[0.15em] transition-colors relative ${
                  isActive(link.path) ? 'text-[#B8FF44]' : 'text-bone/70 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* RIGHT: Desktop Icons */}
          <div className="hidden lg:flex items-center space-x-6 text-[#F0EEE8]">
            <Link to="/search" className="hover:text-[#B8FF44] transition-colors">
              <span className="material-symbols-outlined text-[20px]">search</span>
            </Link>
            <Link to="/wishlist" className="hover:text-[#B8FF44] transition-colors">
              <span className="material-symbols-outlined text-[20px]">favorite</span>
            </Link>
            <button onClick={openCart} className="relative hover:text-[#B8FF44] transition-colors outline-none cursor-pointer">
              <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#B8FF44] text-black text-[10px] font-space font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <Link to="/account" className="hover:text-[#B8FF44] transition-colors">
              <span className="material-symbols-outlined text-[20px]">person</span>
            </Link>
          </div>

          {/* RIGHT: Mobile Icons */}
          <div className="flex lg:hidden items-center space-x-6 text-[#F0EEE8] relative z-20">
            <button onClick={openCart} className="relative outline-none cursor-pointer">
              <span className="material-symbols-outlined text-[24px]">shopping_bag</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#B8FF44] text-black text-[10px] font-space font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button onClick={() => setMenuOpen(true)} aria-label="Open Menu">
              <span className="material-symbols-outlined text-[28px]">menu</span>
            </button>
          </div>

        </div>
      </header>

      {/* Hamburger Overlay (Mobile Only) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
            className="fixed inset-0 z-[100] bg-[rgba(8,8,8,0.97)] lg:hidden flex flex-col justify-center"
          >
            {/* Grain Noise matching page */}
            <div className="noise-overlay pointer-events-none"></div>

            {/* Close Button */}
            <button 
              onClick={() => setMenuOpen(false)}
              className="absolute top-6 right-6 text-white p-2"
              aria-label="Close Menu"
            >
              <span className="material-symbols-outlined text-4xl">close</span>
            </button>

            {/* Nav Links Stacked */}
            <nav className="flex flex-col items-start px-8 space-y-8 relative z-10 w-full">
              {MOBILE_LINKS.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.05 + 0.1, duration: 0.4 }}
                >
                  <Link 
                    to={link.path}
                    className={`font-bebas lg:text-[60px] text-[48px] uppercase tracking-wider block ${
                      isActive(link.path) ? 'text-[#B8FF44]' : 'text-bone hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
            
            {/* Overlay Footer Info */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute bottom-12 w-full px-8 flex justify-between tracking-[0.2em] font-space text-[10px] text-bone/40 uppercase"
            >
              <span>WEAR THE VOID</span>
              <span>©2026</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
