'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import PortalO from '../brand/PortalO';
import BroadcastClock from './BroadcastClock';
import { useBroadcast } from '../../context/BroadcastContext';
import SignalField from '../motion/SignalField';

gsap.registerPlugin(ScrollTrigger);

export default function LiveHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const { broadcast } = useBroadcast();
  
  const xTo = useRef<gsap.QuickToFunc | null>(null);
  const yTo = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    if (!containerRef.current || !videoWrapperRef.current || !contentRef.current) return;

    let ctx = gsap.context(() => {
      // Scroll exit sequence - like camera pulling back from TV feed
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=150%',
          scrub: 0.5,
          pin: true,
        }
      });

      tl.to(videoWrapperRef.current, {
        width: '80vw',
        height: '80vh',
        borderRadius: '2px', // Very sharp editorial crop
        ease: 'power2.inOut',
      }, 0);

      tl.to(titleRef.current, {
        y: '-20vh',
        x: '5vw',
        scale: 0.9,
        ease: 'power1.inOut',
      }, 0);

      tl.to(portalRef.current, {
        scale: 0.5,
        x: '10vw',
        opacity: 0.5,
        ease: 'power2.out',
      }, 0);

      tl.to(contentRef.current, {
        opacity: 0.2, // Keep some content visible but dimmed
        ease: 'power2.out',
      }, 0.5);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!videoWrapperRef.current) return;
    xTo.current = gsap.quickTo(videoWrapperRef.current, "x", { duration: 1, ease: 'power2.out' });
    yTo.current = gsap.quickTo(videoWrapperRef.current, "y", { duration: 1, ease: 'power2.out' });
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!videoWrapperRef.current || !xTo.current || !yTo.current) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    // Very subtle shift (4-10px max)
    const x = ((clientX / innerWidth) - 0.5) * 12;
    const y = ((clientY / innerHeight) - 0.5) * 12;

    xTo.current(x);
    yTo.current(y);
  };

  const handlePointerLeave = () => {
    if (!videoWrapperRef.current) return;
    gsap.to(videoWrapperRef.current, {
      x: 0,
      y: 0,
      duration: 1.5,
      ease: 'power2.out'
    });
  };

  // Signal strength reflects broadcast state: LIVE runs hottest, OFFLINE is
  // nearly monochrome, UPCOMING sits in between — state-reactive, no fake
  // audio-visualization.
  const signalStrength = broadcast?.status === 'live' ? 0.9 : broadcast?.status === 'upcoming' ? 0.35 : 0.15;

  return (
    <SignalField
      as="section"
      strength={signalStrength}
      ref={containerRef as React.Ref<HTMLElement>}
      className="relative w-full h-[100svh] bg-[#020202] overflow-hidden flex items-center justify-center"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Video Shell */}
      <div 
        ref={videoWrapperRef}
        className="absolute inset-0 w-full h-full origin-center overflow-hidden bg-[#050505]"
      >
        <div className="absolute inset-0 bg-black/40 z-10 mix-blend-multiply" />
        <div className="absolute inset-0 scanlines z-20 opacity-[0.15] mix-blend-overlay" />
        <div className="absolute inset-0 bg-grain z-20 opacity-30 mix-blend-overlay pointer-events-none" />
        
        {/* Placeholder state */}
        <div className="absolute inset-0 flex items-center justify-center z-0 opacity-10 filter grayscale blur-sm">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover scale-105"
            poster={broadcast?.poster || "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?q=80&w=2076&auto=format&fit=crop"}
          >
            <source src="https://player.vimeo.com/external/494252666.hd.mp4?s=2f5c15ab8b3558c4cc9edb1f6305a2cd0ea3cf6b&profile_id=175" type="video/mp4" />
          </video>
        </div>

        <div className="absolute bottom-4 right-4 z-20 font-mono text-[10px] tracking-widest text-brand-muted uppercase border border-white/10 px-2 py-1 bg-black/50 backdrop-blur-sm">
          VIDEO FEED / PLACEHOLDER
        </div>
      </div>

      {/* Editorial Content Overlay */}
      <div 
        ref={contentRef}
        className="absolute inset-0 z-30 p-6 md:p-12 flex flex-col justify-between pointer-events-none"
      >
        {/* Top Bar */}
        <div className="flex justify-between items-start pt-20 md:pt-16">
          <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${broadcast?.status === 'live' ? 'bg-brand-purple animate-pulse' : 'bg-brand-muted'}`} />
            <span className="font-mono text-xs md:text-sm tracking-widest text-foreground uppercase">
              {broadcast?.status === 'live' ? `LIVE / ${broadcast?.city}` : `NEXT / ${broadcast?.nextBroadcast?.startTime || '23:00'}`}
            </span>
          </div>
          
          <div className="text-right hidden md:block">
            <BroadcastClock showDate={true} className="font-mono text-xs md:text-sm tracking-widest text-foreground" />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-end md:items-end gap-8 pb-8">
          <div>
            <h1 
              ref={titleRef}
              className="font-display font-bold text-[clamp(4rem,12vw,14rem)] leading-[0.8] tracking-tighter uppercase max-w-[10ch]"
            >
              {broadcast?.artist?.name?.split(' ')[0] || 'INDIA'},<br />IN THE<br />MIX.
            </h1>
            <div className="mt-8 md:mt-12 flex flex-wrap gap-4">
              {broadcast?.genres.map(g => (
                <span key={g} className="font-mono text-xs md:text-sm tracking-widest text-foreground border border-white/20 px-3 py-1 rounded-full backdrop-blur-sm uppercase">
                  {g}
                </span>
              ))}
              <span className="font-mono text-xs md:text-sm tracking-widest text-foreground border border-white/20 px-3 py-1 rounded-full backdrop-blur-sm uppercase">
                {broadcast?.city || 'BOM'}
              </span>
            </div>
          </div>

          <div 
            ref={portalRef}
            className="pointer-events-auto" 
            data-cursor="WATCH"
          >
            <Link href="/live">
              <PortalO size="hero" showText={true} text="WATCH" />
            </Link>
          </div>
        </div>
      </div>
    </SignalField>
  );
}
