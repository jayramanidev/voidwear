import React from 'react';

const Search = () => {
  return (
    <div className="fixed inset-0 z-[100] bg-background">
      <div className="noise-overlay"></div>
      
      <div className="max-w-5xl mx-auto px-6 h-full flex flex-col relative z-10">
        <div className="py-12 border-b border-white/10 flex items-center justify-between">
          <input 
            type="text" 
            placeholder="SEARCH VOID..." 
            autoFocus 
            className="w-full bg-transparent border-none text-4xl md:text-7xl font-bebas text-bone focus:ring-0 outline-none placeholder:text-bone/20 uppercase"
          />
          <button className="material-symbols-outlined text-4xl text-bone/40 hover:text-error transition-colors ml-4" onClick={() => window.history.back()}>close</button>
        </div>
        
        <div className="py-12 flex-1 outline-none">
          <h4 className="font-space text-xs tracking-widest text-void-blue mb-6">TRENDING_SEARCHES</h4>
          <div className="flex flex-wrap gap-4">
            <span className="px-4 py-2 border border-white/20 rounded-full font-dm text-xs text-neon-green cursor-pointer hover:bg-white/5">VOID HOODIE 004</span>
            <span className="px-4 py-2 border border-white/20 rounded-full font-dm text-xs text-bone/60 cursor-pointer hover:bg-white/5">CARGO</span>
            <span className="px-4 py-2 border border-white/20 rounded-full font-dm text-xs text-bone/60 cursor-pointer hover:bg-white/5">LIMITED DROP</span>
            <span className="px-4 py-2 border border-white/20 rounded-full font-dm text-xs text-bone/60 cursor-pointer hover:bg-white/5">MENS</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;
