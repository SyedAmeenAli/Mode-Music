'use client';

import { useCart } from '../../lib/commerce/CartContext';
import { cn } from '../navigation/CustomCursor';

export default function CartIndicator() {
  const { cartCount, setIsCartOpen } = useCart();

  return (
    <button 
      onClick={() => setIsCartOpen(true)}
      className="group flex items-center justify-center relative hover:text-brand-purple transition-colors"
      data-cursor="CLICK"
    >
      <div className="flex items-center gap-2">
        <span className="font-mono text-[10px] tracking-widest uppercase hidden md:inline">CART</span>
        <div className="w-5 h-5 rounded-full border border-white/30 flex items-center justify-center group-hover:border-brand-purple transition-colors bg-black/50 backdrop-blur-sm relative">
          <span className="font-mono text-[9px] font-bold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white group-hover:text-brand-purple transition-colors">
            {cartCount}
          </span>
        </div>
      </div>
    </button>
  );
}
