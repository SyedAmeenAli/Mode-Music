'use client';

import { cn } from '../navigation/CustomCursor';

interface GenreEnvironmentProps {
  visualMode?: string;
  isActive?: boolean;
}

export default function GenreEnvironment({ visualMode = 'default', isActive = true }: GenreEnvironmentProps) {
  
  const environments: Record<string, React.ReactNode> = {
    'breathing': (
      <div className={cn("absolute inset-0 transition-opacity duration-1000", isActive ? "opacity-100" : "opacity-0")}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[150vh] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-purple/20 via-[#050505] to-[#050505] animate-pulse" />
      </div>
    ),
    'grid': (
      <div className={cn("absolute inset-0 transition-opacity duration-1000", isActive ? "opacity-100" : "opacity-0")}>
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '4rem 4rem',
          transform: 'perspective(500px) rotateX(60deg) scale(2)',
          transformOrigin: 'top center'
        }} />
      </div>
    ),
    'split': (
      <div className={cn("absolute inset-0 transition-opacity duration-1000", isActive ? "opacity-100" : "opacity-0")}>
        <div className="absolute inset-0 flex">
          <div className="w-1/2 h-full bg-brand-purple/10 -skew-x-12 translate-x-1/4 scale-150" />
          <div className="w-1/2 h-full bg-white/5 skew-x-12 -translate-x-1/4 scale-150" />
        </div>
      </div>
    ),
    'distortion': (
      <div className={cn("absolute inset-0 transition-opacity duration-1000 mix-blend-difference", isActive ? "opacity-100" : "opacity-0")}>
        <div className="absolute inset-0 bg-brand-purple blur-[100px] opacity-20 scale-150 animate-pulse" style={{ animationDuration: '0.5s' }} />
      </div>
    ),
    'blur': (
      <div className={cn("absolute inset-0 transition-opacity duration-2000", isActive ? "opacity-100" : "opacity-0")}>
        <div className="absolute top-1/4 left-1/4 w-[50vw] h-[50vw] rounded-full bg-brand-purple/30 blur-[120px] animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-1/4 right-1/4 w-[60vw] h-[60vw] rounded-full bg-white/10 blur-[100px] animate-pulse" style={{ animationDuration: '5s' }} />
      </div>
    ),
    'vibration': (
      <div className={cn("absolute inset-0 transition-opacity duration-700", isActive ? "opacity-100" : "opacity-0")}>
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(to bottom, transparent 50%, rgba(255,255,255,0.1) 50%)',
          backgroundSize: '100% 4px',
        }} />
      </div>
    ),
    'radial': (
      <div className={cn("absolute inset-0 transition-opacity duration-1000", isActive ? "opacity-100" : "opacity-0")}>
        <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_center,transparent,transparent_20px,rgba(255,255,255,0.05)_21px,rgba(255,255,255,0.05)_40px)] animate-[spin_60s_linear_infinite]" />
      </div>
    ),
    'asymmetric': (
      <div className={cn("absolute inset-0 transition-opacity duration-1000", isActive ? "opacity-100" : "opacity-0")}>
        <div className="absolute top-0 right-1/3 w-[1px] h-full bg-brand-purple/50 origin-top scale-y-150 -rotate-12" />
        <div className="absolute bottom-0 left-1/4 w-[1px] h-full bg-white/20 origin-bottom scale-y-150 rotate-45" />
      </div>
    ),
    'default': (
      <div className={cn("absolute inset-0 transition-opacity duration-1000 bg-[#050505]", isActive ? "opacity-100" : "opacity-0")} />
    )
  };

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden bg-[#050505]">
      {environments[visualMode] || environments['default']}
      <div className="absolute inset-0 opacity-30 bg-grain mix-blend-overlay" />
    </div>
  );
}
