'use client';

import Link from 'next/link';
import gsap from 'gsap';
import { useEffect } from 'react';

export default function SubmitSuccessPage() {
  
  useEffect(() => {
    gsap.fromTo('.reveal',
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' }
    );
  }, []);

  return (
    <main className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      
      {/* Background capture visual */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-brand-purple rounded-full animate-ping opacity-50 pointer-events-none" />

      <div className="reveal relative z-10">
        <h1 className="font-display font-bold text-[clamp(4rem,10vw,8rem)] leading-[0.85] tracking-tighter uppercase mb-4 text-white">
          SUBMISSION<br />PREVIEW<br />COMPLETE.
        </h1>
        <p className="font-mono text-xs md:text-sm tracking-widest text-brand-purple uppercase mb-12">
          LIVE SUBMISSION BACKEND NOT CONNECTED.
        </p>
      </div>

      <div className="reveal flex flex-col gap-8 items-center relative z-10">
        <p className="font-mono text-[10px] tracking-widest uppercase text-brand-muted max-w-sm">
          IF THIS WERE CONNECTED TO THE REAL PLATFORM, THE PROGRAMMING TEAM WOULD REVIEW YOUR SET.
        </p>

        <Link 
          href="/"
          className="font-mono text-[10px] tracking-widest uppercase border border-white/20 bg-white text-black px-8 py-4 hover:bg-brand-purple transition-colors mt-4"
          data-cursor="CLICK"
        >
          RETURN TO HOME
        </Link>
      </div>

    </main>
  );
}
