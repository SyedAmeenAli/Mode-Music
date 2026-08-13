'use client';

import { useState } from 'react';
import { cn } from '../navigation/CustomCursor';
import Sticker from '../brand/Sticker';
import Link from 'next/link';

const products = [
  { id: '001', name: 'BLACK TEE', spec: 'HEAVYWEIGHT', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780&auto=format&fit=crop' },
  { id: '002', name: 'WHITE TEE', spec: 'RELAXED FIT', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780&auto=format&fit=crop' },
  { id: '003', name: 'HEAVY HOODIE', spec: '500GSM', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1887&auto=format&fit=crop' },
];

export default function ShopTeaser() {
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  return (
    <section className="relative w-full bg-[#E5E4DF] text-[#050505] py-32 md:py-48 px-6 md:px-12 overflow-hidden border-t border-brand-border">
      
      {/* Background Drop Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <h2 className="font-display font-bold text-[clamp(6rem,20vw,30rem)] tracking-tighter uppercase leading-[0.8] text-[#050505]/5 whitespace-nowrap">
          DROP 001
        </h2>
      </div>

      <div className="relative max-w-[1400px] mx-auto z-10 flex flex-col md:flex-row gap-8 md:gap-16">
        
        {/* Left Side Typo */}
        <div className="w-full md:w-1/3 flex flex-col justify-start pt-12">
          <h2 className="font-display font-bold text-[clamp(3rem,6vw,8rem)] tracking-tighter uppercase leading-[0.8] mb-8">
            WEAR THE<br />SIGNAL.
          </h2>
          <Link 
            href="/shop"
            className="self-start font-mono text-[10px] tracking-widest font-bold uppercase bg-[#050505] text-[#E5E4DF] px-6 py-3 rounded-full hover:bg-brand-purple hover:text-foreground transition-colors"
            data-cursor="VIEW"
          >
            ENTER DROP 001 ↗
          </Link>
        </div>

        {/* Right Side Products Layout (Asymmetric, overlapping) */}
        <div className="w-full md:w-2/3 relative h-[600px] md:h-[800px]">
          {products.map((product, i) => {
            const positions = [
              "top-0 left-0 md:left-[10%] w-[60%] md:w-[45%] z-20",
              "top-[20%] right-0 w-[50%] md:w-[40%] z-10",
              "bottom-0 left-[20%] w-[55%] md:w-[50%] z-30"
            ];

            return (
              <div 
                key={product.id}
                className={cn(
                  "absolute group cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]",
                  positions[i]
                )}
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
                data-cursor="VIEW"
              >
                <Link href="/shop" className={cn(
                  "relative w-full aspect-[3/4] bg-[#050505] filter grayscale transition-transform duration-700 ease-out block",
                  hoveredProduct === product.id ? "scale-105 shadow-2xl" : "scale-100 shadow-md",
                  hoveredProduct !== null && hoveredProduct !== product.id ? "opacity-40 blur-sm" : "opacity-100 blur-none"
                )}>
                  {/* Photo Overlay Placeholder */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center opacity-80 mix-blend-screen"
                    style={{ backgroundImage: `url(${product.img})` }}
                  />
                  <div className="absolute inset-0 bg-grain opacity-50 mix-blend-overlay pointer-events-none" />

                  {/* Metadata inside */}
                  <div className={cn(
                    "absolute bottom-4 left-4 flex flex-col font-mono text-[10px] tracking-widest text-background transition-opacity duration-300",
                    hoveredProduct === product.id ? "opacity-100" : "opacity-0"
                  )}>
                    <span className="font-bold text-brand-purple">{product.name}</span>
                    <span>{product.spec}</span>
                    <span>₹ —</span>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      <Sticker text="SOLD OUT" variant="TORN" className="bottom-24 right-24 hidden md:block" rotation={12} />

    </section>
  );
}
