'use client';

import { useAuth } from '@/lib/auth/AuthContext';
import Link from 'next/link';
import MemberBadge from '@/components/user/MemberBadge';

export default function AccountPage() {
  const { user } = useAuth();
  
  if (!user) return null; // handled by layout

  return (
    <div className="flex flex-col">
      <h1 className="font-display font-bold text-[clamp(3rem,8vw,8rem)] leading-[0.85] tracking-tighter uppercase mb-16">
        YOUR<br/>FREQUENCY.
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-4xl border-t border-white/10 pt-12">
        
        {/* Saved Sets Stats */}
        <div className="flex flex-col gap-4">
          <span className="font-mono text-[10px] tracking-widest uppercase text-brand-muted">
            SAVED SETS
          </span>
          <span className="font-display font-bold text-6xl uppercase">
            {user.favouriteSetIds.length}
          </span>
          <Link href="/account/favourites" className="frequency-line font-mono text-xs tracking-widest uppercase text-brand-purple hover:text-white transition-colors w-fit">
            VIEW ALL ↗
          </Link>
        </div>

        {/* Collections Stats */}
        <div className="flex flex-col gap-4">
          <span className="font-mono text-[10px] tracking-widest uppercase text-brand-muted">
            COLLECTIONS
          </span>
          <span className="font-display font-bold text-6xl uppercase">
            {user.collections.length}
          </span>
          <Link href="/account/collections" className="frequency-line font-mono text-xs tracking-widest uppercase text-brand-purple hover:text-white transition-colors w-fit">
            MANAGE ↗
          </Link>
        </div>

        {/* Membership Status */}
        <div className="flex flex-col gap-4 col-span-1 md:col-span-2 border-t border-white/10 pt-12 mt-12">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-[10px] tracking-widest uppercase text-brand-muted">
              SUPPORT LEVEL
            </span>
            <MemberBadge tier={user.membership.tier} />
          </div>
          <p className="font-sans text-lg text-brand-muted max-w-lg mb-6">
            {user.membership.tier === 'free' || user.membership.tier === 'guest' 
              ? "You are currently tuning in on the free frequency. Support the underground and upgrade your signal."
              : "Thank you for supporting the signal. Your connection is active."}
          </p>
          <Link href="/membership" className="font-mono text-xs tracking-widest uppercase border border-white/20 px-6 py-3 hover:bg-white hover:text-black transition-colors w-fit">
            {user.membership.tier === 'free' || user.membership.tier === 'guest' ? 'UPGRADE SIGNAL' : 'MANAGE MEMBERSHIP'}
          </Link>
        </div>

      </div>
    </div>
  );
}
