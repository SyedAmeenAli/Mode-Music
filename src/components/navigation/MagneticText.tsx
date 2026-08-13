'use client';

import { ReactNode, useRef, useState } from 'react';
import gsap from 'gsap';
import { cn } from './CustomCursor';

interface MagneticTextProps {
  children: ReactNode;
  className?: string;
}

export default function MagneticText({ children, className }: MagneticTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    const x = (clientX - (left + width / 2)) * 0.3;
    const y = (clientY - (top + height / 2)) * 0.3;

    gsap.to(ref.current, {
      x,
      y,
      duration: 0.5,
      ease: 'power3.out'
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (!ref.current) return;
    
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: 'elastic.out(1, 0.3)'
    });
  };

  return (
    <div 
      className="relative flex items-center justify-center p-2 cursor-pointer group"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
    >
      <div ref={ref} className={cn("relative transition-all duration-300", className, isHovered ? "tracking-tighter" : "")}>
        {children}
        {/* Hover Energy Dot */}
        <div 
          className={cn(
            "absolute -right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-brand-purple transition-all duration-300",
            isHovered ? "opacity-100 scale-100" : "opacity-0 scale-50"
          )}
        />
      </div>
    </div>
  );
}
