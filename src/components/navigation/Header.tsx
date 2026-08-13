'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Search, User } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PortalO from '../brand/PortalO';
import LiveIndicator from './LiveIndicator';
import MagneticText from './MagneticText';
import BroadcastClock from '../broadcast/BroadcastClock';
import { useBroadcast } from '../../context/BroadcastContext';
import { cn } from './CustomCursor';
import AccountMenu from '../auth/AccountMenu';
import CartIndicator from '../shop/CartIndicator';

gsap.registerPlugin(ScrollTrigger);

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [isSticky, setIsSticky] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const { broadcast } = useBroadcast();

  useEffect(() => {
    if (!headerRef.current) return;
    
    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -50',
        onUpdate: (self) => {
          setIsSticky(self.progress > 0);
        }
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <header 
        ref={headerRef} 
        className={cn(
          "fixed top-0 left-0 w-full z-50 px-6 py-4 transition-all duration-500 text-foreground flex items-center justify-between",
          isSticky 
            ? "bg-[#050505]/90 backdrop-blur-md border-b border-white/10 py-3" 
            : "mix-blend-difference py-6"
        )}
      >
        {/* Left: Brand Mark / Portal */}
        <div className="flex items-center gap-4">
          <Link href="/" data-cursor="HOME">
            <PortalO size="sm" className="text-foreground" />
          </Link>
          <span className="font-display font-bold text-xl tracking-tighter hidden md:block">
            [BRAND]
          </span>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 font-sans font-medium text-sm tracking-wide">
          <Link href="/live" data-cursor="WATCH" className="group">
            <MagneticText>
              {broadcast?.status === 'live' ? (
                <LiveIndicator isLive={true} />
              ) : (
                <span className="font-mono text-[10px] tracking-widest text-brand-purple">
                  NEXT / {broadcast?.nextBroadcast?.startTime || '23:00'}
                </span>
              )}
            </MagneticText>
          </Link>
          
          <div 
            className="relative"
            onMouseEnter={() => setHoveredNav('SETS')}
            onMouseLeave={() => setHoveredNav(null)}
          >
            <Link href="/sets" data-cursor="VIEW">
              <MagneticText>SETS</MagneticText>
            </Link>
            {hoveredNav === 'SETS' && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 flex gap-1 animate-in fade-in slide-in-from-top-2 duration-300 pointer-events-none">
                {[1,2,3].map(i => (
                  <div key={i} className="w-16 h-10 bg-brand-muted/20 border border-white/10" />
                ))}
              </div>
            )}
          </div>
          
          <Link href="/artists" data-cursor="VIEW">
            <MagneticText>ARTISTS</MagneticText>
          </Link>

          <div 
            className="relative"
            onMouseEnter={() => setHoveredNav('GENRES')}
            onMouseLeave={() => setHoveredNav(null)}
          >
            <Link href="/genres" data-cursor="EXPLORE">
              <MagneticText>GENRES</MagneticText>
            </Link>
            {hoveredNav === 'GENRES' && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 flex flex-col items-center gap-1 animate-in fade-in slide-in-from-top-2 duration-300 pointer-events-none">
                <span className="font-mono text-[10px] tracking-widest text-brand-purple">HOUSE</span>
                <span className="font-mono text-[10px] tracking-widest text-white/50">TECHNO</span>
                <span className="font-mono text-[10px] tracking-widest text-white/50">BREAKS</span>
              </div>
            )}
          </div>

          <div 
            className="relative"
            onMouseEnter={() => setHoveredNav('CITIES')}
            onMouseLeave={() => setHoveredNav(null)}
          >
            <Link href="/cities" data-cursor="EXPLORE">
              <MagneticText>CITIES</MagneticText>
            </Link>
            {hoveredNav === 'CITIES' && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 animate-in fade-in slide-in-from-top-2 duration-300 pointer-events-none whitespace-nowrap">
                <span className="font-mono text-[10px] tracking-widest text-brand-purple border border-brand-purple/30 px-2 py-1 bg-black/50">19.0760 N / 72.8777 E</span>
              </div>
            )}
          </div>

          <Link href="/shop" data-cursor="VIEW">
            <MagneticText>SHOP</MagneticText>
          </Link>
        </nav>

        {/* Right Edge: Utilities */}
        <div className="flex items-center gap-6">
          <BroadcastClock className="hidden lg:flex font-mono text-[10px] tracking-widest text-brand-muted" />
          <button className="hover:text-brand-purple transition-colors" data-cursor="SEARCH">
            <Search className="w-5 h-5" />
          </button>
          <CartIndicator />
          <div className="hidden md:block">
            <AccountMenu />
          </div>
          
          <button className="md:hidden font-mono text-xs tracking-widest border border-white/20 px-3 py-1 rounded-full" data-cursor="MENU">
            MENU
          </button>
        </div>
      </header>
    </>
  );
}
