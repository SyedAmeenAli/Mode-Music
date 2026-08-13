'use client';

import { useCart } from '../../lib/commerce/CartContext';
import { formatPrice } from '../../lib/commerce/pricing';
import { cn } from '../navigation/CustomCursor';
import Link from 'next/link';
import { useAuth } from '../../lib/auth/AuthContext';
import { useRouter } from 'next/navigation';

export default function CartDrawer() {
  const { isCartOpen, setIsCartOpen, items, updateQuantity, removeItem, cartSubtotal, products } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    // We route to checkout logic or mock success
    setIsCartOpen(false);
    router.push('/shop/success'); // Mock handoff for preview
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] animate-in fade-in duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-full md:w-[480px] bg-[#050505] border-l border-white/10 z-[110] flex flex-col shadow-2xl animate-in slide-in-from-right duration-500 ease-out">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 md:p-8 border-b border-white/10">
          <h2 className="font-display font-bold text-4xl uppercase tracking-tighter">CART</h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="font-mono text-xs tracking-widest uppercase text-brand-muted hover:text-white"
            data-cursor="CLICK"
          >
            CLOSE [X]
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col gap-8 no-scrollbar">
          {items.length === 0 ? (
            <div className="flex flex-col h-full items-center justify-center text-center opacity-50">
              <h3 className="font-display font-bold text-3xl uppercase mb-4">CART EMPTY.</h3>
              <p className="font-mono text-xs tracking-widest uppercase text-brand-muted">THE SIGNAL HAS OBJECTS.</p>
            </div>
          ) : (
            items.map(item => {
              const product = products.find(p => p.id === item.productId || p.slug === item.productId);
              if (!product) return null;
              const variant = product.variants.find(v => v.id === item.variantId);
              if (!variant) return null;

              const media = product.media.find(m => m.type === 'front') || product.media[0];

              return (
                <div key={`${item.productId}-${item.variantId}`} className="flex gap-6 relative group">
                  <div 
                    className="w-24 h-32 bg-[#111] bg-cover bg-center shrink-0 grayscale group-hover:grayscale-0 transition-all duration-300 border border-white/5"
                    style={{ backgroundImage: `url(${media?.url})` }}
                  />
                  <div className="flex flex-col flex-1 py-1">
                    <div className="flex justify-between items-start gap-4">
                      <Link 
                        href={`/shop/${product.slug}`} 
                        onClick={() => setIsCartOpen(false)}
                        className="font-sans font-bold text-lg uppercase leading-tight group-hover:text-brand-purple transition-colors"
                      >
                        {product.title}
                      </Link>
                      <button 
                        onClick={() => removeItem(item.productId, item.variantId)}
                        className="font-mono text-[10px] tracking-widest uppercase text-brand-muted hover:text-red-400 shrink-0"
                      >
                        REMOVE
                      </button>
                    </div>
                    
                    <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase mt-1 block">
                      {variant.name}
                    </span>

                    <div className="mt-auto flex items-end justify-between w-full">
                      <div className="flex items-center gap-4 font-mono text-xs tracking-widest">
                        <button 
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                          className="w-6 h-6 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                          className="w-6 h-6 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-mono text-xs tracking-widest text-brand-purple">
                        {formatPrice((product.price || 0) * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 md:p-8 border-t border-white/10 bg-[#0A0A0A]">
            <div className="flex flex-col gap-4 mb-8">
              <div className="flex justify-between items-center font-mono text-[10px] tracking-widest uppercase">
                <span className="text-brand-muted">SHIPPING</span>
                <span>CALCULATED AT CHECKOUT</span>
              </div>
              <div className="flex justify-between items-center font-mono text-[10px] tracking-widest uppercase">
                <span className="text-brand-muted">MEMBER DISCOUNT</span>
                {user?.membership.tier === 'member' || user?.membership.tier === 'annual' ? (
                  <span className="text-brand-purple">APPLIED</span>
                ) : (
                  <Link href="/membership" onClick={() => setIsCartOpen(false)} className="text-brand-muted hover:text-white underline decoration-white/20 underline-offset-4">
                    AVAILABLE TO MEMBERS ↗
                  </Link>
                )}
              </div>
              <div className="flex justify-between items-end mt-4 pt-4 border-t border-white/10">
                <span className="font-mono text-xs tracking-widest uppercase">SUBTOTAL</span>
                <span className="font-display font-bold text-3xl text-brand-purple tracking-tighter">
                  {formatPrice(cartSubtotal)}
                </span>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              className="w-full bg-brand-purple text-black font-mono text-xs tracking-widest uppercase py-5 font-bold hover:bg-white transition-colors flex items-center justify-center gap-4 group"
              data-cursor="CLICK"
            >
              <span>CHECKOUT PREVIEW</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
            <p className="text-center font-mono text-[10px] tracking-widest uppercase text-brand-muted mt-4">
              CHECKOUT UNAVAILABLE IN PREVIEW
            </p>
          </div>
        )}
      </div>
    </>
  );
}
