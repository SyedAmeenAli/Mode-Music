'use client';

import PortalO from '../brand/PortalO';

export default function MembershipTeaser() {
  return (
    <section className="w-full bg-background text-foreground py-48 md:py-64 px-6 md:px-12 flex flex-col items-center justify-center border-t border-brand-border">
      <div className="max-w-4xl w-full flex flex-col items-center text-center">
        
        <div className="mb-16 pointer-events-none mix-blend-screen text-brand-purple">
          <PortalO size="lg" className="animate-pulse border-[3px]" />
        </div>

        <h2 className="font-display font-bold text-[clamp(3rem,8vw,10rem)] tracking-tighter uppercase leading-[0.8] mb-12">
          JOIN THE FREQUENCY.
        </h2>
        
        <div className="font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase text-brand-muted space-y-4 mb-24">
          <p>Broadcasts stay free.</p>
          <p>Membership keeps the signal alive.</p>
        </div>

        <button 
          className="group relative flex items-center gap-4 font-mono text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase bg-transparent text-foreground hover:text-brand-purple transition-colors duration-300"
          data-cursor="ENTER"
        >
          <span>BECOME A MEMBER</span>
          <span className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
            →
          </span>
        </button>

      </div>
    </section>
  );
}
