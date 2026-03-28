import React from 'react';
import { Link } from 'react-router-dom';
import LiquidGlassCard from '../components/LiquidGlassCard';
import LiquidGlassButton from '../components/LiquidGlassButton';

const Cart = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="font-bebas text-6xl text-bone mb-12">YOUR CART</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-8">
          {[1, 2].map((item) => (
            <LiquidGlassCard key={item} className="p-4 rounded-xl flex gap-6">
              <div className="w-24 h-32 bg-surface-container-high rounded-lg"></div>
              <div className="flex-1 flex flex-col justify-between py-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-space text-lg font-bold uppercase">Void Hoodie 00{item}</h3>
                    <p className="font-dm text-xs text-bone/40">SIZE: M / COLOR: BLACK</p>
                  </div>
                  <button className="material-symbols-outlined text-bone/40 hover:text-error transition-colors">delete</button>
                </div>
                <div className="flex justify-between items-center mt-4">
                  <div className="flex items-center border border-white/20 rounded-md">
                    <button className="px-3 py-1 text-bone/60 hover:text-bone hover:bg-white/5">-</button>
                    <span className="font-space text-sm px-4">1</span>
                    <button className="px-3 py-1 text-bone/60 hover:text-bone hover:bg-white/5">+</button>
                  </div>
                  <span className="font-space text-neon-green">$240.00</span>
                </div>
              </div>
            </LiquidGlassCard>
          ))}
        </div>

        <div>
          <LiquidGlassCard className="p-8 rounded-2xl sticky top-28">
            <h3 className="font-space text-lg tracking-widest text-bone mb-8">ORDER_SUMMARY</h3>
            
            <div className="space-y-4 font-dm text-sm text-bone/60 border-b border-white/10 pb-6 mb-6">
              <div className="flex justify-between">
                <span>SUBTOTAL</span>
                <span className="text-bone">$480.00</span>
              </div>
              <div className="flex justify-between">
                <span>SHIPPING</span>
                <span className="text-bone">CALCULATED AT CHECKOUT</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center mb-8 font-space">
              <span className="text-lg">TOTAL</span>
              <span className="text-2xl text-neon-green">$480.00</span>
            </div>
            
            <Link to="/checkout" className="block w-full">
              <LiquidGlassButton className="w-full">CHECKOUT</LiquidGlassButton>
            </Link>
          </LiquidGlassCard>
        </div>
      </div>
    </div>
  );
};

export default Cart;
