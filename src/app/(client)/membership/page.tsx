'use client';

import { useAuth } from '@/lib/auth/AuthContext';
import { useAuthIntent } from '@/lib/auth/AuthIntentProvider';
import { useRouter } from 'next/navigation';
import { cn } from '@/components/navigation/CustomCursor';
import Link from 'next/link';
import SignalField from '@/components/motion/SignalField';

export default function MembershipPage() {
  const { user, updateUser } = useAuth();
  const { requireAuth } = useAuthIntent();
  const router = useRouter();

  const handleUpgrade = (tier: 'member' | 'annual') => {
    if (!user) {
      requireAuth({ type: 'BECOME_MEMBER' });
      return;
    }
    // Simulate upgrade process (in real life, redirect to Stripe/Razorpay)
    if (confirm('Simulating payment gateway. Click OK to confirm membership upgrade.')) {
      updateUser({ membership: { tier, state: 'active' } });
      router.push('/account');
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white pt-32 pb-32">
      <div className="px-6 md:px-12 flex flex-col max-w-6xl mx-auto">
        
        <div className="flex items-center gap-3 mb-8">
          <div className="w-2 h-2 bg-brand-purple animate-pulse" />
          <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase">
            MODE MEMBERSHIP
          </span>
        </div>

        <h1 className="font-display font-bold text-[clamp(3rem,8vw,8rem)] leading-[0.85] tracking-tighter uppercase mb-6">
          KEEP THE<br/>SIGNAL ALIVE.
        </h1>
        
        <p className="font-sans text-xl md:text-2xl text-brand-muted max-w-2xl mb-24 leading-relaxed font-medium">
          The broadcasts stay free. The archive stays open. Membership keeps it that way.
        </p>

        {/* Tiers */}
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 w-full">
          
          {/* Free Tier */}
          <div className="flex-1 border border-white/10 p-8 md:p-12 flex flex-col">
            <h2 className="font-display font-bold text-4xl uppercase tracking-tighter mb-2">FREE</h2>
            <span className="font-mono text-xs tracking-widest text-brand-muted uppercase mb-12 block">
              FOREVER
            </span>
            
            <ul className="font-mono text-sm tracking-widest uppercase flex flex-col gap-6 mb-16 flex-1">
              <li className="flex items-center gap-4">
                <span className="text-white">+</span>
                <span className="text-brand-muted">LIVE BROADCASTS</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="text-white">+</span>
                <span className="text-brand-muted">FULL ARCHIVE ACCESS</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="text-white">+</span>
                <span className="text-brand-muted">SAVE SETS & COLLECTIONS</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="text-white">+</span>
                <span className="text-brand-muted">SCHEDULE REMINDERS</span>
              </li>
            </ul>

            {user?.membership.tier === 'free' ? (
              <div className="font-mono text-xs tracking-widest uppercase border border-white/10 text-white/50 px-6 py-4 text-center cursor-not-allowed">
                CURRENT TIER
              </div>
            ) : !user ? (
              <button 
                onClick={() => router.push('/signup')}
                className="font-mono text-xs tracking-widest uppercase border border-white/20 px-6 py-4 hover:bg-white hover:text-black transition-colors"
                data-cursor="CLICK"
              >
                CREATE FREE ACCOUNT
              </button>
            ) : null}
          </div>

          {/* Member Tier — concentrated signal field, purple energy builds on interaction */}
          <SignalField as="div" strength={1} className="flex-1 border border-brand-purple p-8 md:p-12 flex flex-col relative overflow-hidden group">
            {/* Background Graphic */}
            <div className="absolute inset-0 bg-brand-purple/5 pointer-events-none group-hover:bg-brand-purple/10 transition-colors" />
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-purple/20 blur-[100px] pointer-events-none" />

            <div className="relative z-10">
              <h2 className="font-display font-bold text-4xl uppercase tracking-tighter mb-2 text-brand-purple">MEMBER</h2>
              <span className="font-mono text-xs tracking-widest text-brand-muted uppercase mb-12 block">
                ₹ — / MONTH
              </span>
              
              <ul className="font-mono text-sm tracking-widest uppercase flex flex-col gap-6 mb-16 flex-1">
                <li className="flex items-center gap-4">
                  <span className="text-brand-purple">●</span>
                  <span>EVERYTHING IN FREE</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="text-brand-purple">●</span>
                  <span>MEMBER BADGE</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="text-brand-purple/50">○</span>
                  <span className="text-brand-muted">EARLY EVENT ACCESS (SOON)</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="text-brand-purple/50">○</span>
                  <span className="text-brand-muted">MERCH DISCOUNTS (SOON)</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="text-brand-purple/50">○</span>
                  <span className="text-brand-muted">MEMBER ONLY TRANSMISSIONS (SOON)</span>
                </li>
              </ul>

              {user?.membership.tier === 'member' || user?.membership.tier === 'annual' ? (
                <div className="font-mono text-xs tracking-widest uppercase bg-white text-black px-6 py-4 text-center cursor-default">
                  ACTIVE MEMBER
                </div>
              ) : (
                <button 
                  onClick={() => handleUpgrade('member')}
                  className="font-mono text-xs tracking-widest uppercase bg-brand-purple text-black px-6 py-4 hover:bg-white transition-colors w-full"
                  data-cursor="CLICK"
                >
                  UPGRADE SIGNAL
                </button>
              )}
            </div>
          </SignalField>

        </div>
      </div>
    </main>
  );
}
