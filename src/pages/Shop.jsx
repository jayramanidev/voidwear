import React, { useState, useMemo } from 'react';
import LiquidGlassCard from '../components/LiquidGlassCard';
import { useCart } from '../context/CartContext';

// Mock Product Array
const mockProducts = [
  { id: 1, name: 'VOID HOODIE 001', category: 'OUTERWEAR', price: 240.00, material: 'TECH-FABRIC', img: '', date: '2026-01-01' },
  { id: 2, name: 'STATIC TEE 01', category: 'TOPS', price: 85.00, material: 'ORGANIC COTTON', img: '', date: '2026-02-15' },
  { id: 3, name: 'PHANTOM CARGO PANT', category: 'BOTTOMS', price: 310.00, material: 'MODULAR SYSTEM', img: '', date: '2025-11-20' },
  { id: 4, name: 'VOID BEANIE', category: 'ACCESSORIES', price: 45.00, material: 'MERINO WOOL', img: '', date: '2026-03-05' },
  { id: 5, name: 'OBSIDIAN JACKET', category: 'OUTERWEAR', price: 450.00, material: 'GORE-TEX', img: '', date: '2025-12-10' },
  { id: 6, name: 'NOISE TEE', category: 'TOPS', price: 95.00, material: 'HEAVYWEIGHT COTTON', img: '', date: '2026-02-01' },
  { id: 7, name: 'TACTICAL BELT', category: 'ACCESSORIES', price: 120.00, material: 'NYLON WEBBING', img: '', date: '2026-01-20' },
  { id: 8, name: 'GRAVITY SHORT', category: 'BOTTOMS', price: 180.00, material: 'STRETCH NYLON', img: '', date: '2026-03-10' },
];

const categories = ['ALL_DROPS', 'OUTERWEAR', 'TOPS', 'BOTTOMS', 'ACCESSORIES'];

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState('ALL_DROPS');
  const [sortBy, setSortBy] = useState('NEWEST');
  const { addToCart } = useCart();

  // Process sorting and filtering
  const processedProducts = useMemo(() => {
    // Filter
    let result = mockProducts;
    if (activeCategory !== 'ALL_DROPS') {
      result = result.filter(item => item.category === activeCategory);
    }

    // Sort
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'PRICE_ASC':
          return a.price - b.price;
        case 'PRICE_DESC':
          return b.price - a.price;
        case 'NEWEST':
        default:
          return new Date(b.date) - new Date(a.date);
      }
    });

    return result;
  }, [activeCategory, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <h1 className="font-bebas text-6xl tracking-tight text-bone mb-4">CATALOG</h1>
          <div className="flex flex-wrap gap-4">
            {categories.map((cat) => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-space text-xs border rounded-full px-4 py-2 hover:bg-white/10 transition-colors ${
                  activeCategory === cat 
                    ? 'text-neon-green border-neon-green/30 bg-neon-green/5' 
                    : 'text-bone/60 border-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        <div>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-surface-container-low font-space text-xs text-bone/60 border border-white/20 rounded-md px-4 py-2 focus:ring-1 focus:ring-void-blue outline-none cursor-pointer hover:border-white/40 transition-colors"
          >
            <option value="NEWEST" className="bg-background">SORT: NEWEST</option>
            <option value="PRICE_ASC" className="bg-background">SORT: PRICE ASC</option>
            <option value="PRICE_DESC" className="bg-background">SORT: PRICE DESC</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {processedProducts.length === 0 ? (
          <div className="col-span-full py-24 text-center font-space text-bone/40 tracking-widest">
            NO ITEMS FOUND MATCHING THIS FILTER
          </div>
        ) : (
          processedProducts.map((product) => (
            <div key={product.id} className="group relative flex flex-col">
              <LiquidGlassCard className="aspect-[3/4] overflow-hidden rounded-2xl mb-6 relative">
                <div className="w-full h-full bg-surface-container-high flex items-center justify-center opacity-40">
                  <span className="material-symbols-outlined text-4xl text-bone/20">image</span>
                </div>
                {/* Notice the click event attached directly to Add to Cart */}
                <button 
                  onClick={() => addToCart(product)}
                  className="liquid-glass absolute bottom-4 right-4 h-12 w-12 rounded-full flex items-center justify-center hover:bg-neon-green group/btn transition-colors active:scale-95"
                  aria-label="Add to cart"
                >
                  <span className="material-symbols-outlined text-white group-hover/btn:text-black">add_shopping_cart</span>
                </button>
              </LiquidGlassCard>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-space text-lg font-bold uppercase">{product.name}</h3>
                  <p className="font-dm text-xs text-bone/40 uppercase">{product.material}</p>
                </div>
                <span className="font-space text-neon-green">${product.price.toFixed(2)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Shop;
