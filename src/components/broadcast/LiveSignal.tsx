'use client';

import { cn } from '../navigation/CustomCursor';

interface LiveSignalProps {
  className?: string;
  showText?: boolean;
}

export default function LiveSignal({ className, showText = true }: LiveSignalProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative flex items-center justify-center w-3 h-3">
        {/* Central dot */}
        <div className="absolute w-2 h-2 bg-brand-purple rounded-full z-10" />
        
        {/* Slow expanding ring 1 */}
        <div className="absolute w-2 h-2 border border-brand-purple rounded-full animate-ping opacity-75" style={{ animationDuration: '3s' }} />
        
        {/* Slow expanding ring 2 */}
        <div className="absolute w-2 h-2 border border-brand-purple rounded-full animate-ping opacity-50" style={{ animationDuration: '3s', animationDelay: '1.5s' }} />
      </div>
      
      {showText && (
        <span className="font-mono text-xs font-bold tracking-widest uppercase">
          LIVE
        </span>
      )}
    </div>
  );
}
