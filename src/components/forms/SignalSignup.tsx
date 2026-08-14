'use client';

import { useState } from 'react';
import { cn } from '../navigation/CustomCursor';
import PortalO from '../brand/PortalO';
import StickerTakeover from '../brand/StickerTakeover';

export default function SignalSignup() {
  const [isFocused, setIsFocused] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Fake success
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  return (
    <section className="relative w-full bg-background text-foreground py-32 md:py-48 px-6 md:px-12 flex flex-col items-center justify-center border-t border-brand-border overflow-hidden">
      {/* Signature sticker takeover — plays once as this section enters view */}
      <StickerTakeover />

      <div className="max-w-4xl w-full text-center relative z-10">
        <h2 className="font-display font-bold text-[clamp(3rem,8vw,10rem)] tracking-tighter uppercase leading-[0.8] mb-6">
          GET THE SIGNAL.
        </h2>
        <p className="font-mono text-[10px] md:text-xs tracking-[0.2em] text-brand-muted uppercase mb-24">
          Broadcasts. Drops. Parties. Nothing useless.
        </p>

        {status === 'success' ? (
          <div className="flex flex-col items-center justify-center animate-in fade-in zoom-in duration-500 h-[200px]">
            <PortalO size="lg" className="text-brand-purple mb-8" />
            <span className="font-mono text-[10px] tracking-widest text-brand-purple uppercase">
              FORM CONNECTION PENDING [DEV]
            </span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="relative w-full max-w-3xl mx-auto group">
            
            {/* Visual response to typing */}
            <div className={cn(
              "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-all duration-300 mix-blend-screen text-brand-purple z-0",
              inputValue.length > 0 ? "opacity-30 scale-[5]" : "opacity-0 scale-100"
            )}>
              <PortalO size="sm" className="border-4 animate-pulse" />
            </div>

            <input 
              type="email" 
              placeholder="YOUR EMAIL"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              required
              disabled={status === 'submitting'}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              className="relative z-10 w-full bg-transparent border-none outline-none font-sans text-3xl md:text-6xl lg:text-8xl tracking-tighter text-center pb-8 placeholder:text-brand-muted/20 focus:placeholder:opacity-0 transition-all disabled:opacity-50 font-bold uppercase"
            />
            
            {/* Animated Bottom Line */}
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-border/30">
              <div className={cn(
                "h-full bg-brand-purple transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]",
                isFocused || inputValue.length > 0 ? "w-full" : "w-0 mx-auto"
              )} />
            </div>

            <button 
              type="submit"
              disabled={status === 'submitting' || inputValue.length === 0}
              className={cn(
                "mt-12 font-mono text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]",
                inputValue.length > 0 ? "opacity-100 translate-y-0 text-brand-purple" : "opacity-0 translate-y-8 pointer-events-none text-brand-muted"
              )}
              data-cursor="ENTER"
            >
              {status === 'submitting' ? 'TUNING...' : 'TUNE ME IN ↗'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
