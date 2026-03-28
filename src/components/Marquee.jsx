import React from 'react';

const Marquee = () => {
  // Repeat the string tightly to form a solid text block without gaps
  const singleText = "NEW DROP — SS26 — LIMITED STOCK — VOIDWEAR — WEAR THE VOID — DROP 004 — ";
  const textContent = singleText.repeat(3);

  return (
    <div className="w-full h-[40px] bg-[#111111] overflow-hidden flex items-center">
      {/* 
        Using 3 identical strips side-by-side explicitly satisfies the constraint 
        to use 'translateX(-33.3333%)' so that exactly one-third of the flex container 
        (one full strip) rotates out cleanly per cycle, achieving perfect math natively.
      */}
      <div className="flex w-max animate-marquee-css hover:[animation-play-state:paused]">
        <div className="text-[#B8FF44] font-space text-[13px] uppercase tracking-[0.1em] whitespace-nowrap pe-2">
          {textContent}
        </div>
        <div className="text-[#B8FF44] font-space text-[13px] uppercase tracking-[0.1em] whitespace-nowrap pe-2">
          {textContent}
        </div>
        <div className="text-[#B8FF44] font-space text-[13px] uppercase tracking-[0.1em] whitespace-nowrap pe-2">
          {textContent}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
