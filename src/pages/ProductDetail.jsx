import React from 'react';
import LiquidGlassButton from '../components/LiquidGlassButton';
import LiquidGlassCard from '../components/LiquidGlassCard';

const ProductDetail = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <LiquidGlassCard className="aspect-[3/4] overflow-hidden rounded-2xl relative flex items-center justify-center h-[70vh]">
          <span className="material-symbols-outlined text-6xl text-bone/10">wallpaper</span>
        </LiquidGlassCard>

        <div className="flex flex-col pt-8">
          <div className="mb-8">
            <h1 className="font-bebas text-6xl tracking-tight text-bone mb-2">VOID HOODIE 004</h1>
            <p className="font-space text-2xl text-neon-green">$240.00</p>
          </div>

          <div className="mb-10 content font-dm text-bone/60 leading-relaxed max-w-lg">
            Constructed from advanced technical fabrics, this piece provides elemental protection without compromising the dark, silent aesthetic of the Voidwear design system.
          </div>

          <div className="mb-8">
            <h4 className="font-space text-xs tracking-widest text-void-blue mb-4">COLOR_</h4>
            <div className="flex gap-4">
              <button className="h-8 w-8 rounded-full bg-matte-black border border-white/20 ring-2 ring-offset-2 ring-offset-background ring-neon-green"></button>
              <button className="h-8 w-8 rounded-full bg-white border border-white/20"></button>
            </div>
          </div>

          <div className="mb-12">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-space text-xs tracking-widest text-void-blue">SIZE_</h4>
              <button className="font-dm text-xs text-bone/40 underline hover:text-bone">SIZE GUIDE</button>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {['S', 'M', 'L', 'XL'].map((size) => (
                <button key={size} className="py-3 border border-white/20 font-space text-sm hover:border-void-blue transition-colors focus:bg-white/10 rounded-md">
                  {size}
                </button>
              ))}
            </div>
          </div>

          <LiquidGlassButton className="w-full mb-8">ADD TO CART</LiquidGlassButton>

          {/* Accordion mockup */}
          <div className="border-t border-white/10">
            <div className="py-4 border-b border-white/10 flex justify-between items-center cursor-pointer hover:text-void-blue transition-colors">
              <span className="font-space text-sm tracking-widest uppercase">Details & Specs</span>
              <span className="material-symbols-outlined">add</span>
            </div>
            <div className="py-4 border-b border-white/10 flex justify-between items-center cursor-pointer hover:text-void-blue transition-colors">
              <span className="font-space text-sm tracking-widest uppercase">Shipping & Returns</span>
              <span className="material-symbols-outlined">add</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
