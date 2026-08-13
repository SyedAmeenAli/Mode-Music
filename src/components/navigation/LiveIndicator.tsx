'use client';

import { cn } from './CustomCursor';

interface LiveIndicatorProps {
  isLive?: boolean;
  className?: string;
}

export default function LiveIndicator({ isLive = true, className }: LiveIndicatorProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative flex items-center justify-center w-2 h-2">
        <div className={cn("absolute w-full h-full rounded-full", isLive ? "bg-brand-purple" : "bg-brand-muted")} />
        {isLive && (
          <div className="absolute w-full h-full rounded-full bg-brand-purple animate-ping opacity-75" />
        )}
      </div>
      <span className={cn(
        "font-mono text-sm tracking-wider uppercase",
        isLive ? "text-foreground" : "text-brand-muted"
      )}>
        LIVE
      </span>
    </div>
  );
}
