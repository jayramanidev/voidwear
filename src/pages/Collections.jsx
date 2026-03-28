import React from 'react';

const Collections = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="font-bebas text-6xl text-bone mb-16 text-center">LOOKBOOK SCSS26</h1>
      
      <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="break-inside-avoid relative group overflow-hidden rounded-2xl">
            <div className={`bg-surface-container-high w-full ${i % 2 === 0 ? 'h-96' : 'h-64'} flex items-center justify-center`}>
              <span className="material-symbols-outlined text-border/20 text-6xl opacity-20">photo_camera</span>
            </div>
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
              <h3 className="font-space text-lg text-neon-green">LOOK {i}</h3>
              <p className="font-dm text-xs text-bone/60 mt-2">TECHNICAL EXPLORATION</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Collections;
