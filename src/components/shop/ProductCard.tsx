'use client';

import Link from 'next/link';
import { Product } from '../../types/commerce';
import { formatPrice } from '../../lib/commerce/pricing';
import { cn } from '../navigation/CustomCursor';
import { useState } from 'react';
import SignalField from '../motion/SignalField';

interface ProductCardProps {
  product: Product;
  variant?: 'portrait' | 'landscape' | 'square';
  className?: string;
  depthParallax?: number; // Used in custom layouts for depth fields
}

export default function ProductCard({ product, variant = 'portrait', className, depthParallax = 0 }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  const frontMedia = product.media.find(m => m.type === 'front') || product.media[0];
  const altMedia = product.media.find(m => m.type !== 'front');
  
  const aspectClass = {
    portrait: 'aspect-[3/4]',
    landscape: 'aspect-[4/3]',
    square: 'aspect-square'
  }[variant];

  const renderStatus = () => {
    switch (product.status) {
      case 'sold-out':
        return <div className="absolute top-4 right-4 bg-white text-black px-2 py-1 font-mono text-[10px] tracking-widest uppercase">SOLD OUT</div>;
      case 'coming-soon':
        return <div className="absolute top-4 right-4 bg-brand-purple text-black px-2 py-1 font-mono text-[10px] tracking-widest uppercase">COMING SOON</div>;
      default:
        return null;
    }
  };

  return (
    <Link 
      href={`/shop/${product.slug}`}
      className={cn("group block relative w-full flex flex-col gap-4", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-cursor={product.status === 'available' ? 'ADD' : 'VIEW'}
      style={{
        transform: depthParallax !== 0 ? `translateY(${depthParallax}px)` : 'none',
        transition: 'transform 0.1s ease-out'
      }}
    >
      <SignalField
        as="div"
        strength={0.6}
        className={cn("relative w-full overflow-hidden bg-[#111] group-hover:shadow-[8px_8px_0px_0px_#591398] group-hover:-translate-x-1 group-hover:-translate-y-1 transition-all duration-300", aspectClass)}
      >

        {/* Main Media */}
        <div 
          className="absolute inset-0 bg-cover bg-center filter transition-all duration-700 ease-out z-10 group-hover:scale-105"
          style={{ backgroundImage: `url(${isHovered && altMedia ? altMedia.url : frontMedia?.url})` }}
        />

        {/* Overlays */}
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-20 pointer-events-none" />
        
        {renderStatus()}

        <div className="absolute bottom-4 left-4 font-mono text-[10px] tracking-widest text-[#F4F3EF] uppercase bg-black/40 px-2 py-1 backdrop-blur-sm border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity z-20">
          {product.id.replace('prod-', 'OBJ-')}
        </div>
      </SignalField>

      <div className="flex flex-col gap-1 w-full">
        <div className="flex justify-between items-start gap-4">
          <h3 className="font-sans font-bold text-lg md:text-xl uppercase tracking-tighter text-foreground group-hover:text-brand-purple transition-colors truncate">
            {product.title}
          </h3>
          <span className="font-mono text-xs tracking-widest text-brand-purple shrink-0 mt-1">
            {formatPrice(product.price)}
          </span>
        </div>
        <div className="font-mono text-[10px] tracking-widest text-brand-muted uppercase truncate">
          {product.subtitle}
        </div>
      </div>
    </Link>
  );
}
