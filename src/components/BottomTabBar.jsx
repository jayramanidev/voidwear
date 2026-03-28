import React, { useId } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Grid, Search, User, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

const TABS = [
  { name: 'HOME', path: '/', icon: Home },
  { name: 'SHOP', path: '/shop', icon: Grid },
  { name: 'SEARCH', path: '/search', icon: Search },
  { name: 'ACCOUNT', path: '/account', icon: User },
  { name: 'CART', path: '/cart', icon: ShoppingBag, isCart: true },
];

const BottomTabBar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount, openCart } = useCart();
  const filterId = `bottomNavLiquidGlass-${useId().replace(/:/g, '')}`;

  return (
    <div className="fixed bottom-0 left-0 w-full z-50 md:hidden block pb-safe">
      {/* Hidden SVG Filter for Refraction */}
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
        className="absolute inset-0 z-0 pointer-events-none border-t border-white/20"
        style={{
          backdropFilter: `url(#${filterId})`,
          WebkitBackdropFilter: `url(#${filterId})`,
          background: 'rgba(255,255,255,0.03)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)'
        }}
      />

      {/* Tab Flexbox */}
      <nav className="relative z-10 w-full h-[70px] flex items-center justify-around px-2">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = location.pathname === tab.path;
          
          return (
             <motion.button
               key={tab.name}
               onClick={() => tab.isCart ? openCart() : navigate(tab.path)}
               whileTap={{ scale: 0.9 }}
               className="relative flex flex-col items-center justify-center w-[20%] h-full outline-none pt-2"
             >
               {isActive && (
                 <motion.div
                   layoutId="tabIndicator"
                   className="absolute top-1 w-[3px] h-[3px] rounded-full bg-[#B8FF44] drop-shadow-[0_0_8px_rgba(184,255,68,0.8)]"
                   transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                 />
               )}
               
               <div className="relative mt-1">
                 <Icon 
                   size={22} 
                   strokeWidth={1.5}
                   className={`transition-all duration-300 ${
                     isActive 
                       ? 'text-[#B8FF44] scale-[1.1] shadow-glow-[#B8FF44]' 
                       : 'text-[rgba(240,238,232,0.45)]'
                   }`}
                   style={{
                     filter: isActive ? 'drop-shadow(0px 0px 6px rgba(184,255,68,0.5))' : 'none'
                   }}
                 />
                 {tab.isCart && cartCount > 0 && (
                   <span className="absolute -top-[6px] -right-[8px] bg-[#B8FF44] text-black text-[9px] font-space font-bold w-[14px] h-[14px] rounded-full flex items-center justify-center tracking-tighter shadow-sm z-10">
                     {cartCount}
                   </span>
                 )}
               </div>
               
               <span 
                 className={`font-space text-[9px] uppercase mt-[4px] tracking-widest transition-colors duration-300 ${
                   isActive ? 'text-[#B8FF44]' : 'text-[rgba(240,238,232,0.45)]'
                 }`}
               >
                 {tab.name}
               </span>
             </motion.button>
          );
        })}
      </nav>
    </div>
  );
};

export default BottomTabBar;
