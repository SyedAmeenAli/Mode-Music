'use client';

import { useState } from 'react';
import { cn } from '../navigation/CustomCursor';

export default function ShareBroadcast() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'INDIA, IN THE MIX',
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (err) {
      console.log('Share failed', err);
    }
  };

  return (
    <button 
      onClick={handleShare}
      className="relative overflow-hidden group hover:text-brand-purple transition-colors hidden md:block"
      data-cursor="VIEW"
    >
      <span className={cn(
        "transition-opacity duration-300 block",
        copied ? "opacity-0" : "opacity-100"
      )}>
        SHARE
      </span>
      
      <span className={cn(
        "absolute inset-0 transition-opacity duration-300 block text-brand-purple",
        copied ? "opacity-100" : "opacity-0 pointer-events-none"
      )}>
        COPIED
      </span>

      {/* Tiny scan line on copy */}
      <div className={cn(
        "absolute bottom-0 left-0 h-[1px] bg-brand-purple transition-transform duration-500 ease-out",
        copied ? "w-full scale-x-100" : "w-0 scale-x-0"
      )} />
    </button>
  );
}
