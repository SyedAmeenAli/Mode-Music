'use client';

import { getProductBySlug } from '@/data/shop';
import { notFound } from 'next/navigation';
import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/lib/commerce/CartContext';
import VariantSelector from '@/components/shop/VariantSelector';
import MemberBenefit from '@/components/shop/MemberBenefit';
import { formatPrice } from '@/lib/commerce/pricing';
import { cn } from '@/components/navigation/CustomCursor';
import gsap from 'gsap';

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);
  
  const { addItem } = useCart();
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    if (!product) return;
    const defaultVariant = product.variants.find(v => v.stockStatus === 'in-stock');
    if (defaultVariant) setSelectedVariantId(defaultVariant.id);
  }, [product]);

  if (!product) return notFound();

  const handleAdd = () => {
    if (!selectedVariantId || product.status !== 'available') return;

    setIsAdding(true);

    // Cart mutation happens immediately — the scan sweep below is purely
    // cosmetic feedback. It used to gate addItem() behind the tween's
    // onComplete, so a backgrounded/throttled tab (alt-tab, minimized) meant
    // the tween never fired, the item never got added, and the button stayed
    // stuck disabled on "ADDED." forever.
    addItem(product.id, selectedVariantId, 1);

    gsap.fromTo('.add-scan',
      { scaleX: 0, opacity: 1, transformOrigin: 'left' },
      { scaleX: 1, opacity: 0, duration: 0.6, ease: 'power2.out' }
    );

    setTimeout(() => setIsAdding(false), 600);
  };

  const isAvailable = product.status === 'available';
  const selectedVariant = product.variants.find(v => v.id === selectedVariantId);
  const displayPrice = selectedVariant?.priceOverride ?? product.price;

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <div className="flex flex-col lg:flex-row w-full h-full lg:h-screen pt-[104px]">
        
        {/* Left: Scrollable Media Gallery */}
        <div className="w-full lg:w-[60%] lg:h-full lg:overflow-y-auto no-scrollbar flex flex-col border-r border-white/10 relative">
          
          <Link href="/shop" className="absolute top-6 left-6 z-20 font-mono text-[10px] tracking-widest text-brand-muted uppercase hover:text-white bg-black/50 px-3 py-1 backdrop-blur-sm border border-white/10" data-cursor="VIEW">
            ← SHOP
          </Link>

          {product.media.map((m, i) => (
            <div key={m.id} className="w-full aspect-[4/5] lg:aspect-auto lg:h-[80vh] relative group cursor-pointer" data-cursor="ZOOM">
              <div 
                className="absolute inset-0 bg-cover bg-center filter grayscale group-hover:grayscale-0 transition-all duration-500 border-b border-white/10"
                style={{ backgroundImage: `url(${m.url})` }}
              />
              <div className="absolute bottom-4 left-6 font-mono text-[10px] tracking-widest text-brand-muted uppercase bg-black/40 px-2 py-1 backdrop-blur-sm border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                {m.type}
              </div>
            </div>
          ))}
        </div>

        {/* Right: Sticky Information */}
        <div className="w-full lg:w-[40%] flex flex-col justify-between p-6 md:p-12 lg:h-full lg:overflow-y-auto no-scrollbar">
          
          <div className="flex flex-col gap-8 pb-12">
            
            {/* Header */}
            <div>
              <div className="font-mono text-[10px] tracking-widest text-brand-muted uppercase mb-4">
                {product.dropId?.replace('-', ' ')} / {product.id.replace('prod-', 'OBJ ')}
              </div>
              <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl uppercase tracking-tighter mb-2">
                {product.title}
              </h1>
              <h2 className="font-mono text-xs tracking-widest text-brand-muted uppercase mb-8">
                {product.subtitle}
              </h2>
              
              <div className="font-display font-bold text-3xl text-brand-purple tracking-tighter flex items-center gap-4">
                {formatPrice(displayPrice)}
                {product.status === 'sold-out' && (
                  <span className="font-mono text-xs tracking-widest text-black bg-white px-2 py-1 uppercase">SOLD OUT</span>
                )}
                {product.status === 'coming-soon' && (
                  <span className="font-mono text-xs tracking-widest text-black bg-brand-purple px-2 py-1 uppercase">COMING SOON</span>
                )}
              </div>
            </div>

            {/* Selection */}
            {isAvailable && product.variants.length > 0 && (
              <div className="border-t border-white/10 pt-8">
                <div className="flex justify-between items-center mb-6">
                  <VariantSelector 
                    variants={product.variants}
                    selectedId={selectedVariantId}
                    onSelect={setSelectedVariantId}
                  />
                </div>
                {product.category === 'tee' || product.category === 'hoodie' ? (
                  <button className="font-mono text-[10px] tracking-widest text-brand-muted uppercase hover:text-white underline decoration-white/20 underline-offset-4 w-fit">
                    SIZE GUIDE
                  </button>
                ) : null}
              </div>
            )}

            {/* Description & Metadata */}
            <div className="border-t border-white/10 pt-8 flex flex-col gap-8">
              <p className="font-sans text-lg text-brand-muted leading-relaxed">
                {product.description}
              </p>

              {product.metadata && (
                <div className="flex flex-col gap-2">
                  {Object.entries(product.metadata).map(([key, val]) => (
                    <div key={key} className="grid grid-cols-3 gap-4 font-mono text-[10px] tracking-widest uppercase">
                      <span className="text-brand-muted">{key}</span>
                      <span className="col-span-2 text-white">{val}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Action Footer */}
          <div className="pt-8 border-t border-white/10 flex flex-col gap-4 sticky bottom-0 bg-[#050505]/95 backdrop-blur-md pb-6">
            <MemberBenefit product={product} />
            
            <button
              onClick={handleAdd}
              disabled={!isAvailable || !selectedVariantId || isAdding}
              className={cn(
                "relative overflow-hidden w-full font-mono text-xs tracking-widest uppercase py-5 font-bold transition-colors flex items-center justify-center gap-4 group",
                !isAvailable ? "bg-white/10 text-brand-muted cursor-not-allowed" : "bg-white text-black hover:bg-brand-purple"
              )}
              data-cursor={isAvailable && selectedVariantId ? "ADD" : undefined}
            >
              <span className="relative z-10 flex items-center gap-3">
                {isAdding ? 'ADDED.' : isAvailable ? 'ADD TO CART' : 'UNAVAILABLE'}
              </span>
              
              {/* Scan overlay */}
              <div className="add-scan absolute inset-0 bg-brand-purple z-0 origin-left scale-x-0 opacity-0" />
            </button>
          </div>

        </div>

      </div>
    </main>
  );
}
