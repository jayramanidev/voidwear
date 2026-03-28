import React from 'react';
import LiquidGlassCard from '../components/LiquidGlassCard';
import LiquidGlassButton from '../components/LiquidGlassButton';
import Marquee from '../components/Marquee';

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center -mt-24 overflow-hidden">
        {/* Radial Void Gradient */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_var(--color-primary-container))] opacity-20" style={{ background: 'radial-gradient(circle at center, var(--color-primary-container) 0%, black 60%, black 100%)' }}></div>
        <h1 className="relative z-10 font-bebas text-[18vw] leading-none tracking-tighter text-center select-none text-white drop-shadow-[0_0_40px_rgba(79,70,255,0.3)]">
          VOIDWEAR
        </h1>
        <div className="relative z-10 -mt-8 flex flex-col items-center">
          <p className="font-dm text-2xl tracking-[0.3em] uppercase mb-12 text-bone/80">Wear The Void.</p>
          <div className="flex flex-col md:flex-row gap-6">
            <LiquidGlassButton variant="default">SHOP NOW</LiquidGlassButton>
            <LiquidGlassButton variant="neon">NEW DROP</LiquidGlassButton>
          </div>
        </div>
        {/* Margin Note */}
        <div className="absolute right-8 bottom-32 hidden lg:block">
          <span className="vertical-text font-space text-[10px] tracking-[0.5em] text-bone/30 uppercase">SERIAL_NO: 000-VOID-26</span>
        </div>
      </section>

      {/* Marquee */}
      <Marquee />

      {/* Featured Drops */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <h2 className="font-bebas text-6xl tracking-tight text-bone">FEATURED DROPS</h2>
          <div className="font-space text-[10px] tracking-widest text-bone/40">[ 001 - 003 ]</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Product 1 */}
          <div className="group relative flex flex-col">
            <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-surface-container-low mb-6 relative">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0" alt="product" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVuPg7y2adc1Q1wDMI3DwAfVrX9k4m6rnCI9_wblMRBNVThqhtPhZr_9rloSkhLaEVjhzn7io467whAXy3PaKTCEm9nHKv_LCYcLHXHZWY-6k-A6x0m6IAJxdF0lHR11wnk4jxdvxEY75scYy0TYCVswTmRx50eYGB-Mmg_EGQPlyEKdtIbQVugi_VbXVhS8SfXiwJE2FCOFt-T9YVOkrh6TeUy4kYjhkc-_tWXMp_HNZMJUAUF0bkd98eQEowYYsJi-S7usDlYR8" />
              <button className="liquid-glass absolute bottom-4 right-4 h-12 w-12 rounded-full flex items-center justify-center hover:bg-neon-green group/btn transition-colors">
                <span className="material-symbols-outlined text-white group-hover/btn:text-black">add_shopping_cart</span>
              </button>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-space text-lg font-bold">VOID HOODIE 004</h3>
                <p className="font-dm text-xs text-bone/40">TECH-FABRIC / WATER-RESISTANT</p>
              </div>
              <span className="font-space text-neon-green">$240.00</span>
            </div>
          </div>
          
          {/* Product 2 */}
          <div className="group relative flex flex-col mt-12 md:mt-24">
            <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-surface-container-low mb-6 relative">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0" alt="product" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKK5tgJmRviO9k8YSriHigIeuW3l4R6qaA7R-PQrHYZP9TPAPQPS5c4XEUUCnqWb9Zu651ZkCbZt2_fodYoSjNToY65sxt2g8IuB7NN-R3r796n7ET911iAiK3eJps0bYxP_IQheCIuoYFYiZzVkjmeM6U_LLqYuJqwmNbeyUeE9bms5eEIZj7ZXqwR3P3y-CvskZRzZfA2tuO5k1SYFp-oi_47jC9oq5MzdcCdrWZSKXF6DzM2UWhVrbgPF3aelch3WVOunH9XTQ" />
              <button className="liquid-glass absolute bottom-4 right-4 h-12 w-12 rounded-full flex items-center justify-center hover:bg-neon-green group/btn transition-colors">
                <span className="material-symbols-outlined text-white group-hover/btn:text-black">add_shopping_cart</span>
              </button>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-space text-lg font-bold">STATIC TEE</h3>
                <p className="font-dm text-xs text-bone/40">ORGANIC COTTON / OVERSIZED</p>
              </div>
              <span className="font-space text-neon-green">$85.00</span>
            </div>
          </div>
          
          {/* Product 3 */}
          <div className="group relative flex flex-col">
            <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-surface-container-low mb-6 relative">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0" alt="product" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfEe1-zYVpw1EgBm-nZ4iyDH8SEnH1GsbJ8bh6vhzIx5f0kqORbdua9LYR2DTLZrx0LoMv2h5ilDExRfRixc8xteHqGTGK5quB6OGSAdFOQv59_YAdVh5ou7zVwm6urvlEGLzGa-tezINjxaHYZhp_JrS-frqE4zij1yefhT5iLpjzeNbpkI6iKiyIVRUeZ0s7vwU9LkDt2gvgTdfqg6_ZopnaD3LRjN0XcgJrBzkRoZ6pf4ajlKmkKGAUR3o6flNENYf7PfA2m4o" />
              <button className="liquid-glass absolute bottom-4 right-4 h-12 w-12 rounded-full flex items-center justify-center hover:bg-neon-green group/btn transition-colors">
                <span className="material-symbols-outlined text-white group-hover/btn:text-black">add_shopping_cart</span>
              </button>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-space text-lg font-bold">PHANTOM CARGO PANT</h3>
                <p className="font-dm text-xs text-bone/40">MODULAR / 12-POCKET SYSTEM</p>
              </div>
              <span className="font-space text-neon-green">$310.00</span>
            </div>
          </div>
        </div>
      </section>

      {/* Culture Quote */}
      <section className="py-40 bg-surface-container-lowest relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <h2 className="font-bebas text-7xl md:text-8xl leading-none">
                STYLE IS A <span className="text-void-blue">WEAPON</span>.<br/>
                SILENCE IS THE <span className="text-outline">LOUDEST</span> STATEMENT.
            </h2>
            <div className="absolute -top-10 -left-10 text-[12rem] font-bebas text-white opacity-[0.02] select-none">VOID</div>
          </div>
          <div className="space-y-8">
            <p className="font-dm text-xl leading-relaxed text-bone/60">
                Voidwear exists in the spaces between traditional luxury and utilitarian survivalism. We believe that what you wear should act as a buffer between your identity and the noise of the digital age. 
            </p>
            <div className="flex items-center space-x-4">
              <div className="h-px w-20 bg-neon-green"></div>
              <span className="font-space text-sm tracking-widest text-neon-green">MANIFESTO_001</span>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <h2 className="font-bebas text-5xl mb-16 text-center">CATEGORIES</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <LiquidGlassCard className="aspect-square rounded-2xl p-8 flex flex-col justify-between group cursor-pointer hover:bg-void-blue/10 transition-colors">
              <div className="font-space text-[10px] tracking-widest text-bone/40">EXTERIOR_PROTECTION</div>
              <h3 className="font-bebas text-4xl group-hover:text-void-blue transition-colors">OUTERWEAR</h3>
              <div className="flex justify-end">
                <span className="material-symbols-outlined text-4xl opacity-20 group-hover:opacity-100 transition-opacity">north_east</span>
              </div>
          </LiquidGlassCard>

          <LiquidGlassCard className="aspect-square rounded-2xl p-8 flex flex-col justify-between group cursor-pointer hover:bg-neon-green/10 transition-colors">
              <div className="font-space text-[10px] tracking-widest text-bone/40">CORE_ESSENTIALS</div>
              <h3 className="font-bebas text-4xl group-hover:text-neon-green transition-colors">TOPS</h3>
              <div className="flex justify-end">
                <span className="material-symbols-outlined text-4xl opacity-20 group-hover:opacity-100 transition-opacity">north_east</span>
              </div>
          </LiquidGlassCard>

          <LiquidGlassCard className="aspect-square rounded-2xl p-8 flex flex-col justify-between group cursor-pointer hover:bg-white/5 transition-colors">
              <div className="font-space text-[10px] tracking-widest text-bone/40">STRUCTURAL_FORMS</div>
              <h3 className="font-bebas text-4xl group-hover:italic transition-all">BOTTOMS</h3>
              <div className="flex justify-end">
                <span className="material-symbols-outlined text-4xl opacity-20 group-hover:opacity-100 transition-opacity">north_east</span>
              </div>
          </LiquidGlassCard>

          <LiquidGlassCard className="aspect-square rounded-2xl p-8 flex flex-col justify-between group cursor-pointer hover:bg-void-blue/10 transition-colors">
              <div className="font-space text-[10px] tracking-widest text-bone/40">SYSTEM_AUGMENTS</div>
              <h3 className="font-bebas text-4xl group-hover:text-void-blue transition-colors">ACCESSORIES</h3>
              <div className="flex justify-end">
                <span className="material-symbols-outlined text-4xl opacity-20 group-hover:opacity-100 transition-opacity">north_east</span>
              </div>
          </LiquidGlassCard>
        </div>
      </section>
    </>
  );
};

export default Home;
