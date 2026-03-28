import React from 'react';

const LiquidGlassCard = ({ children, className = '' }) => {
  return (
    <div className={`liquid-glass ${className}`}>
      {children}
    </div>
  );
};

export default LiquidGlassCard;
