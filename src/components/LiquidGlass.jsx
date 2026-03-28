import React, { useState, useId, useEffect } from 'react';

const LiquidGlass = ({ children, className = '' }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  
  // Create a unique ID for this instance's filter to prevent 
  // global filter clashing when multiple LiquidGlass components exist.
  const baseId = useId();
  const filterId = `liquidGlass-${baseId.replace(/:/g, '')}`;

  // We use React state to drive the physics and scale
  const scale = isPressed ? 0.98 : isHovered ? 1.02 : 1;
  
  // Manage smooth interpolation for SVG displacement scale 
  // since standard CSS transitions don't reliably animate SVG attributes
  const [displacementScale, setDisplacementScale] = useState(18);
  
  useEffect(() => {
    let animationFrame;
    const targetScale = isHovered ? 24 : 18;
    
    const animateDisplacement = () => {
      setDisplacementScale(prev => {
        // Fast cubic ease approximation for SVG attribute
        const diff = targetScale - prev;
        if (Math.abs(diff) < 0.1) return targetScale;
        return prev + diff * 0.15;
      });
      animationFrame = requestAnimationFrame(animateDisplacement);
    };
    
    animationFrame = requestAnimationFrame(animateDisplacement);
    return () => cancelAnimationFrame(animationFrame);
  }, [isHovered]);

  const springTransition = "all 500ms cubic-bezier(0.34, 1.56, 0.64, 1)";

  return (
    <div 
      className={`relative group ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setIsPressed(false); }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      style={{
        transform: `scale(${scale})`,
        transition: springTransition,
        border: '1px solid rgba(255,255,255,0.25)',
        boxShadow: 'inset 2px 2px 0px 0px rgba(255, 255, 255, 0.1)'
      }}
    >
      {/* Hidden SVG Filter Defs for actual distortion */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feTurbulence 
              type="fractalNoise" 
              baseFrequency="0.015" 
              numOctaves="3" 
              result="noise" 
            />
            <feDisplacementMap 
              in="SourceGraphic" 
              in2="noise" 
              scale={displacementScale} 
              xChannelSelector="R" 
              yChannelSelector="G" 
            />
          </filter>
        </defs>
      </svg>

      {/* Refraction Surface Overlay */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none rounded-[inherit]"
        style={{ 
          // Uses backdrop-filter for refraction of elements behind it
          backdropFilter: `url(#${filterId})`,
          WebkitBackdropFilter: `url(#${filterId})`,
        }} 
      />

      {/* Specular Highlight Layer */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none rounded-[inherit] mix-blend-screen"
        style={{
          background: 'radial-gradient(circle at 0% 0%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 50%)',
          opacity: isHovered ? 1 : 0.5,
          transition: springTransition
        }}
      />
      
      {/* Base Glass Tint */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none rounded-[inherit]"
        style={{ background: 'rgba(255,255,255,0.03)' }}
      />

      {/* Content wrapper */}
      <div className="relative z-10 w-full h-full rounded-[inherit]">
        {children}
      </div>
    </div>
  );
};

export default LiquidGlass;
