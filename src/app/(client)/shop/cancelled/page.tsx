'use client';

import Link from 'next/link';
import { useCart } from '@/lib/commerce/CartContext';
import gsap from 'gsap';
import { useEffect } from 'react';

export default function ShopCancelledPage() {
  const { setIsCartOpen } = useCart();

  useEffect(() => {
    gsap.fromTo('.reveal',
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' }
    );
  }, []);

  return (
    <main className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-6 text-center">
      <div className="reveal">
        <h1 className="font-display font-bold text-[clamp(4rem,10vw,8rem)] leading-[0.85] tracking-tighter uppercase mb-4 text-white">
          CHECKOUT<br />INTERRUPTED.
        </h1>
        <p className="font-mono text-xs tracking-widest text-brand-muted uppercase mb-12">
          YOUR CART HAS BEEN SAVED.
        </p>
      </div>

      <div className="reveal flex flex-col gap-4 items-center">
        <button 
          onClick={() => setIsCartOpen(true)}
          className="font-mono text-[10px] tracking-widest uppercase border border-white/20 bg-white text-black px-8 py-4 hover:bg-brand-purple transition-colors"
          data-cursor="CLICK"
        >
          RETURN TO CART
        </button>
        <Link 
          href="/shop"
          className="font-mono text-[10px] tracking-widest uppercase text-brand-muted hover:text-white transition-colors"
        >
          CONTINUE BROWSING
        </Link>
      </div>
    </main>
  );
}
