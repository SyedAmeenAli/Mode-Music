'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useCart } from '@/lib/commerce/CartContext';
import gsap from 'gsap';

export default function ShopSuccessPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();

    gsap.fromTo('.reveal',
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' }
    );
  }, [clearCart]);

  return (
    <main className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-6 text-center">
      <div className="reveal">
        <h1 className="font-display font-bold text-[clamp(4rem,10vw,8rem)] leading-[0.85] tracking-tighter uppercase mb-4 text-brand-purple">
          CHECKOUT<br />PREVIEW.
        </h1>
        <p className="font-mono text-xs tracking-widest text-brand-muted uppercase mb-12">
          NO REAL ORDER WAS PLACED.
        </p>
      </div>

      <div className="reveal">
        <Link 
          href="/shop"
          className="font-mono text-[10px] tracking-widest uppercase border border-white/20 px-8 py-4 hover:bg-white hover:text-black transition-colors"
          data-cursor="VIEW"
        >
          RETURN TO SHOP
        </Link>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center reveal">
        <span className="font-mono text-[10px] tracking-widest uppercase text-white/30 bg-black/50 px-2 py-1 backdrop-blur-sm border border-white/10">
          PREVIEW STATE: NO REAL ORDER CREATED
        </span>
      </div>
    </main>
  );
}
