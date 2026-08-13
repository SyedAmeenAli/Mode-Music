'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Link from 'next/link';
import { Product, Drop } from '@/types/commerce';
import ProductCard from '@/components/shop/ProductCard';

interface Props {
  products: Product[];
  drops: Drop[];
}

export default function ShopClient({ products, drops }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const drop = drops[0];

  useEffect(() => {
    if (!containerRef.current) return;
    
    // Minimal opening interaction
    const tl = gsap.timeline();
    tl.fromTo('.reveal-text-1', { x: -50, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 })
      .fromTo('.reveal-text-2', { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .fromTo('.reveal-text-3', { scale: 1.1, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, ease: 'power3.out' }, '-=0.4')
      .fromTo('.product-grid', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, '-=0.5');

  }, []);

  return (
    <main className="min-h-screen bg-[#050505] text-white pt-32 pb-32 overflow-hidden" ref={containerRef}>
      <div className="px-6 md:px-12 flex flex-col">
        
        {/* Intro */}
        <div className="mb-24 md:mb-32">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-2 h-2 bg-brand-purple" />
            <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase">
              OBJECTS / INDIA
            </span>
          </div>

          <h1 className="font-display font-bold text-[clamp(4rem,10vw,12rem)] leading-[0.85] tracking-tighter uppercase mix-blend-difference">
            <div className="reveal-text-1 block">WEAR</div>
            <div className="reveal-text-2 block text-[clamp(2rem,4vw,4rem)] text-brand-muted mt-2 mb-2">THE</div>
            <div className="reveal-text-3 block text-brand-purple">SIGNAL.</div>
          </h1>
        </div>

        {/* Drop Context */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-white/10 pb-8 gap-8">
          <div>
            <h2 className="font-display font-bold text-4xl uppercase tracking-tighter mb-2">{drop.title}</h2>
            <p className="font-mono text-xs tracking-widest text-brand-muted uppercase max-w-sm">
              {drop.description}
            </p>
          </div>
          <Link 
            href={`/shop/drop/${drop.slug}`}
            className="font-mono text-[10px] tracking-widest uppercase border border-white/20 px-6 py-3 hover:bg-white hover:text-black transition-colors shrink-0"
            data-cursor="VIEW"
          >
            EXPLORE CAMPAIGN ↗
          </Link>
        </div>

        {/* Editorial Product Grid */}
        <div className="product-grid w-full">
          {products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
              
              {/* Product 1: Large Left */}
              <div className="md:col-span-8">
                <ProductCard product={products[0]} variant="landscape" />
              </div>

              {/* Product 2: Vertical Right */}
              <div className="md:col-span-4 mt-8 md:mt-32">
                {products[1] && <ProductCard product={products[1]} variant="portrait" depthParallax={40} />}
              </div>

              {/* Product 3: Centered Below */}
              <div className="md:col-span-6 md:col-start-4 mt-8 md:mt-24">
                {products[2] && <ProductCard product={products[2]} variant="square" depthParallax={-20} />}
              </div>

            </div>
          ) : (
            <div className="py-24 text-center">
              <h3 className="font-display font-bold text-4xl uppercase mb-4">DROP INCOMING.</h3>
              <p className="font-mono text-xs tracking-widest text-brand-muted uppercase">OBJECTS FROM THE SIGNAL.</p>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}
