'use client';

import { getDropBySlug, getProductsByDrop } from '@/data/shop';
import ProductCard from '@/components/shop/ProductCard';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { use } from 'react';

export default function DropDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const drop = getDropBySlug(slug);
  
  if (!drop) return notFound();

  const products = getProductsByDrop(drop.id);

  return (
    <main className="min-h-screen bg-[#050505] text-white pt-32 pb-32">
      <div className="px-6 md:px-12 flex flex-col">
        
        <Link href="/shop" className="font-mono text-[10px] tracking-widest text-brand-muted uppercase hover:text-white mb-12 block w-fit" data-cursor="VIEW">
          ← BACK TO SHOP
        </Link>

        {/* Campaign Hero */}
        <div className="mb-24 md:mb-32">
          <h1 className="font-display font-bold text-[clamp(4rem,10vw,12rem)] leading-[0.85] tracking-tighter uppercase text-brand-purple mb-8">
            {drop.title}
          </h1>
          <div className="flex flex-col md:flex-row gap-8 md:gap-16 max-w-4xl">
            <span className="font-mono text-xs tracking-widest text-brand-muted uppercase shrink-0">
              [BRAND] OBJECTS / {drop.index.toString().padStart(3, '0')}
            </span>
            <p className="font-sans text-xl md:text-3xl text-white font-medium leading-relaxed">
              {drop.description}
            </p>
          </div>
        </div>

        {/* Manifesto/Visual (Mocked) */}
        <div className="w-full h-[50vh] md:h-[70vh] bg-[#111] mb-24 md:mb-32 relative overflow-hidden group">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center filter grayscale opacity-50 group-hover:opacity-80 group-hover:scale-105 transition-all duration-1000 ease-out" />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="font-mono text-sm tracking-widest text-white/50 uppercase mix-blend-overlay">
              CAMPAIGN VISUAL FEED OFFLINE
            </span>
          </div>
        </div>

        {/* Objects Grid */}
        <div className="border-t border-white/10 pt-16">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-2 h-2 bg-brand-purple" />
            <h2 className="font-mono text-[10px] tracking-widest text-brand-muted uppercase">
              AVAILABLE OBJECTS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {products.map((product, i) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                variant="portrait"
                depthParallax={i % 2 === 0 ? 0 : 40}
              />
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
