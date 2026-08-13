'use client';

import { Product } from '../../types/commerce';
import { useAuth } from '../../lib/auth/AuthContext';
import { getMemberDiscountAmount, formatPrice } from '../../lib/commerce/pricing';

export default function MemberBenefit({ product }: { product: Product }) {
  const { user } = useAuth();
  
  if (!product.memberDiscountEligible) return null;

  const discountAmount = getMemberDiscountAmount(product, user);

  if (user?.membership.tier === 'member' || user?.membership.tier === 'annual') {
    if (discountAmount > 0) {
      return (
        <div className="font-mono text-[10px] tracking-widest uppercase text-brand-purple flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-brand-purple rounded-full animate-pulse" />
          MEMBER BENEFIT APPLIED (-{formatPrice(discountAmount)})
        </div>
      );
    }
    // If config is null/0, just state the benefit exists
    return (
      <div className="font-mono text-[10px] tracking-widest uppercase text-brand-purple flex items-center gap-2">
        <div className="w-1.5 h-1.5 bg-brand-purple rounded-full" />
        MEMBER BENEFIT AVAILABLE
      </div>
    );
  }

  // Not a member
  return (
    <div className="font-mono text-[10px] tracking-widest uppercase text-brand-muted flex items-center justify-between">
      <span>MEMBERS RECEIVE A MERCH BENEFIT.</span>
      <a href="/membership" className="hover:text-white underline decoration-white/20 underline-offset-4">
        JOIN ↗
      </a>
    </div>
  );
}
