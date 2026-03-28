import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-surface-container-lowest border-t border-white/5 py-20 px-10 relative overflow-hidden mt-32">
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-noise"></div>
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 relative z-10">
        <div className="col-span-2 md:col-span-1">
          <div className="font-bebas text-4xl text-bone mb-8">VOIDWEAR</div>
          <p className="font-dm text-xs text-bone/40 leading-loose max-w-xs">
            ARCHITECTING THE FUTURE OF ANONYMOUS APPAREL. DESIGNED IN THE VOID, REALIZED IN THE PHYSICAL.
          </p>
        </div>
        
        <div className="flex flex-col space-y-4">
          <h4 className="font-space text-[10px] tracking-widest text-void-blue">NAVIGATION</h4>
          <Link to="/" className="font-dm text-xs text-bone/60 hover:text-white transition-colors">HOME</Link>
          <Link to="/shop" className="font-dm text-xs text-bone/60 hover:text-white transition-colors">SHOP</Link>
          <Link to="/collections" className="font-dm text-xs text-bone/60 hover:text-white transition-colors">COLLECTIONS</Link>
          <Link to="/account" className="font-dm text-xs text-bone/60 hover:text-white transition-colors">ACCOUNT</Link>
        </div>
        
        <div className="flex flex-col space-y-4">
          <h4 className="font-space text-[10px] tracking-widest text-void-blue">SOCIAL</h4>
          <a href="#" className="font-dm text-xs text-bone/60 hover:text-white transition-colors">INSTAGRAM</a>
          <a href="#" className="font-dm text-xs text-bone/60 hover:text-white transition-colors">X / TWITTER</a>
          <a href="#" className="font-dm text-xs text-bone/60 hover:text-white transition-colors">DISCORD</a>
        </div>
        
        <div className="flex flex-col space-y-4">
          <h4 className="font-space text-[10px] tracking-widest text-void-blue">NEWSLETTER</h4>
          <div className="flex">
            <input 
              type="email" 
              placeholder="ENTER EMAIL" 
              className="bg-surface-container-highest border-none rounded-l-md font-space text-[10px] px-4 py-3 focus:ring-1 focus:ring-void-blue w-full outline-none text-bone"
            />
            <button className="bg-neon-green text-black font-space text-[10px] font-bold px-4 py-3 rounded-r-md hover:bg-white transition-colors">JOIN</button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="font-dm text-[10px] text-bone/20 tracking-tight">
            ©2024_2026 VOIDWEAR_INDUSTRIES. ALL RIGHTS RESERVED.
        </div>
        <div className="font-space text-[10px] text-neon-green">
            LAT: 34.0522° N / LONG: 118.2437° W
        </div>
      </div>
    </footer>
  );
};

export default Footer;
