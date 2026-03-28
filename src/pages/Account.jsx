import React from 'react';
import LiquidGlassCard from '../components/LiquidGlassCard';

const Account = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="font-bebas text-6xl text-bone mb-12">MY ACCOUNT</h1>
      
      <div className="flex flex-col md:flex-row gap-12">
        <div className="w-full md:w-64 space-y-2">
          <button className="w-full text-left px-4 py-3 bg-white/10 text-neon-green font-space text-sm tracking-widest rounded-md border border-white/20">PROFILE</button>
          <button className="w-full text-left px-4 py-3 hover:bg-white/5 text-bone/60 hover:text-bone font-space text-sm tracking-widest rounded-md transition-colors">ORDERS</button>
          <button className="w-full text-left px-4 py-3 hover:bg-white/5 text-bone/60 hover:text-bone font-space text-sm tracking-widest rounded-md transition-colors">WISHLIST</button>
          <button className="w-full text-left px-4 py-3 hover:bg-white/5 text-bone/60 hover:text-bone font-space text-sm tracking-widest rounded-md transition-colors">SETTINGS</button>
        </div>
        
        <div className="flex-1">
          <LiquidGlassCard className="p-8 rounded-2xl">
            <h2 className="font-space text-lg tracking-widest text-void-blue mb-8">PERSONAL_DETAILS</h2>
            
            <form className="space-y-6 max-w-lg font-dm">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs text-bone/60 mb-2">FIRST NAME</label>
                  <input type="text" defaultValue="User" className="w-full bg-surface-container-highest border border-white/10 rounded-md px-4 py-3 text-bone focus:border-neon-green focus:ring-1 focus:ring-neon-green outline-none" />
                </div>
                <div>
                  <label className="block text-xs text-bone/60 mb-2">LAST NAME</label>
                  <input type="text" defaultValue="Name" className="w-full bg-surface-container-highest border border-white/10 rounded-md px-4 py-3 text-bone focus:border-neon-green focus:ring-1 focus:ring-neon-green outline-none" />
                </div>
              </div>
              
              <div>
                <label className="block text-xs text-bone/60 mb-2">EMAIL (READ-ONLY)</label>
                <input type="email" readOnly defaultValue="user@voidwear.io" className="w-full bg-surface-container-low border border-white/5 rounded-md px-4 py-3 text-bone/40 outline-none" />
              </div>
              
              <button type="button" className="px-8 py-3 bg-neon-green text-black font-space font-bold rounded-full hover:bg-white transition-colors">SAVE CHANGES</button>
            </form>
          </LiquidGlassCard>
        </div>
      </div>
    </div>
  );
};

export default Account;
