import React from 'react';

const LiquidGlassButton = ({ children, onClick, variant = 'default', className = '', ...props }) => {
  const baseClass = "liquid-glass rounded-full px-12 py-4 flex items-center justify-center group transition-transform active:scale-95 hover:scale-105";
  const styles = {
    default: "text-void-blue font-bold font-space uppercase tracking-widest",
    neon: "border-neon-green/40 text-neon-green font-bold font-space uppercase tracking-widest"
  };
  
  return (
    <button onClick={onClick} className={`${baseClass} ${className}`} {...props}>
      <span className={styles[variant] || styles.default}>
        {children}
      </span>
    </button>
  );
}

export default LiquidGlassButton;
