'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

// Re-exported for backward compatibility — canonical home is lib/utils.ts
// (a plain module, not 'use client'), since Server Components cannot invoke
// functions exported from a client module directly.
import { cn } from '../../lib/utils';
export { cn };

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  
  const [cursorText, setCursorText] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isMediaHover, setIsMediaHover] = useState(false);

  // We use refs to track state within the event listener without triggering rerenders
  const stateRef = useRef({
    isVisible: false,
    text: '',
    isMediaHover: false
  });

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsMobile(true);
      return;
    }

    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;
    
    gsap.set([cursor, follower], { xPercent: -50, yPercent: -50 });

    const xToCursor = gsap.quickTo(cursor, "x", { duration: 0.1, ease: "power3" });
    const yToCursor = gsap.quickTo(cursor, "y", { duration: 0.1, ease: "power3" });
    
    const xToFollower = gsap.quickTo(follower, "x", { duration: 0.5, ease: "power3" });
    const yToFollower = gsap.quickTo(follower, "y", { duration: 0.5, ease: "power3" });

    const onMouseMove = (e: MouseEvent) => {
      xToCursor(e.clientX);
      yToCursor(e.clientY);
      xToFollower(e.clientX);
      yToFollower(e.clientY);

      if (!stateRef.current.isVisible) {
        stateRef.current.isVisible = true;
        setIsVisible(true);
      }
      
      const target = e.target as HTMLElement;
      const cursorTarget = target.closest('[data-cursor]');
      
      if (cursorTarget) {
        const text = cursorTarget.getAttribute('data-cursor') || '';
        const isMedia = ['WATCH', 'PLAY', 'ENTER'].includes(text);
        
        if (stateRef.current.text !== text) {
          stateRef.current.text = text;
          setCursorText(text);
        }
        
        if (stateRef.current.isMediaHover !== isMedia) {
          stateRef.current.isMediaHover = isMedia;
          setIsMediaHover(isMedia);
        }
      } else {
        if (stateRef.current.text !== '') {
          stateRef.current.text = '';
          setCursorText('');
        }
        if (stateRef.current.isMediaHover) {
          stateRef.current.isMediaHover = false;
          setIsMediaHover(false);
        }
      }
    };

    const onMouseLeave = () => {
      stateRef.current.isVisible = false;
      setIsVisible(false);
    };
    
    const onMouseEnter = () => {
      stateRef.current.isVisible = true;
      setIsVisible(true);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.body.addEventListener('mouseleave', onMouseLeave);
    document.body.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.body.removeEventListener('mouseleave', onMouseLeave);
      document.body.removeEventListener('mouseenter', onMouseEnter);
    };
  }, []); // Empty dependency array prevents re-binding on state change

  if (isMobile) return null;

  return (
    <div className={cn("fixed inset-0 pointer-events-none z-[100] transition-opacity duration-300", isVisible ? "opacity-100" : "opacity-0")}>
      <div 
        ref={cursorRef} 
        className="absolute top-0 left-0 w-1.5 h-1.5 bg-foreground rounded-full mix-blend-difference"
        style={{ willChange: 'transform' }}
      />
      <div 
        ref={followerRef} 
        className={cn(
          "absolute top-0 left-0 flex items-center justify-center rounded-full transition-all duration-300 ease-out",
          cursorText 
            ? (isMediaHover ? "w-[90px] h-[90px] bg-brand-purple/20 backdrop-blur-sm border border-brand-purple/30" : "w-20 h-20 bg-background/80 backdrop-blur-md border border-brand-border") 
            : "w-8 h-8 border border-white/20"
        )}
        style={{ willChange: 'transform' }}
      >
        <span 
          ref={textRef}
          className={cn(
            "text-[10px] font-mono tracking-widest font-bold transition-all duration-300 ease-out",
            cursorText ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-50 blur-sm",
            isMediaHover ? "text-foreground" : "text-brand-purple"
          )}>
          {cursorText}
        </span>
      </div>
    </div>
  );
}
