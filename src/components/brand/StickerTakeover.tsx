'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '../navigation/CustomCursor';
import Sticker from './Sticker';
import { DESKTOP_STICKERS, MOBILE_STICKERS, StickerConfig, EntrySide } from './stickerTakeoverConfig';

gsap.registerPlugin(ScrollTrigger);

// Large offscreen entry offsets in px, per direction. Deliberately not
// relative to element size (transform: translate would need that) —
// plain px keeps GSAP's x/y props simple to animate to 0.
function entryOffset(side: EntrySide, scaleFactor: number): { x: number; y: number } {
  const M = 700 * scaleFactor;
  const S = 480 * scaleFactor;
  switch (side) {
    case 'left': return { x: -M, y: 0 };
    case 'right': return { x: M, y: 0 };
    case 'top': return { x: 0, y: -S };
    case 'bottom': return { x: 0, y: S };
    case 'top-left': return { x: -S, y: -S };
    case 'top-right': return { x: S, y: -S };
    case 'bottom-left': return { x: -S, y: S };
    case 'bottom-right': return { x: S, y: S };
  }
}

const VARIANT_CLASS: Record<StickerConfig['variant'], string> = {
  THERMAL: "bg-[#F4F3EF] text-[#050505] font-mono font-bold tracking-widest px-3 py-1.5 text-[10px] md:text-xs border border-[#050505]/20",
  STAMP: "bg-transparent text-brand-purple font-display font-bold uppercase text-lg md:text-2xl border-2 border-brand-purple px-3 py-1",
  TORN: "bg-brand-muted text-[#050505] font-sans font-black italic uppercase px-4 py-2 text-xs md:text-sm",
  CIRCULAR: "bg-[#050505] text-[#F4F3EF] font-mono text-[9px] md:text-[10px] tracking-widest w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center text-center leading-tight border border-brand-border",
  WRISTBAND: "bg-brand-purple text-[#050505] font-mono font-bold uppercase tracking-widest px-6 py-1 text-[10px] md:text-xs",
};

/**
 * Signature "sticker takeover" moment — the section suddenly gets
 * physically plastered with underground broadcast stickers. Deterministic
 * composition (no Math.random), single non-pinned ScrollTrigger that plays
 * once when the section enters view, GSAP-only (transform/opacity, no
 * per-sticker RAF, no React state per frame). Decorative stickers are
 * plain divs with zero event listeners; only a handful reuse the real
 * <Sticker> component to stay hover/drag/peel-interactive afterward.
 */
export default function StickerTakeover({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      const build = (configs: StickerConfig[], scaleFactor: number) => {
        const els = configs.map(cfg => containerRef.current!.querySelector<HTMLElement>(`[data-sticker-id="${cfg.id}"]`)).filter(Boolean) as HTMLElement[];
        if (els.length === 0) return;

        if (reducedMotion) {
          // Show the final collage directly, no barrage — just a gentle fade.
          gsap.set(els, { xPercent: -50, yPercent: -50, x: 0, y: 0, autoAlpha: 0 });
          configs.forEach((cfg, i) => {
            const el = els[i];
            if (!el) return;
            gsap.set(el, { rotation: cfg.rotationEnd, scale: cfg.scale });
          });
          gsap.to(els, { autoAlpha: 1, duration: 0.6, ease: 'power2.out' });
          return;
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%',
            once: true,
          },
        });

        configs.forEach((cfg, i) => {
          const el = els[i];
          if (!el) return;
          const offset = entryOffset(cfg.entrySide, scaleFactor);

          gsap.set(el, {
            xPercent: -50,
            yPercent: -50,
            x: offset.x,
            y: offset.y,
            rotation: cfg.rotationStart,
            scale: cfg.scale * 0.9,
            autoAlpha: 0,
          });

          tl.to(el, {
            x: 0,
            y: 0,
            rotation: cfg.rotationEnd,
            scale: cfg.scale,
            autoAlpha: 1,
            duration: cfg.duration,
            ease: 'back.out(1.6)',
          }, cfg.delay);
        });
      };

      mm.add('(min-width: 768px)', () => {
        build(DESKTOP_STICKERS, 1);
        return () => {};
      });
      mm.add('(max-width: 767px)', () => {
        build(MOBILE_STICKERS, 0.55);
        return () => {};
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn("absolute inset-0 pointer-events-none overflow-hidden", className)}
      aria-hidden="true"
    >
      {DESKTOP_STICKERS.map(cfg => (
        <div
          key={cfg.id}
          data-sticker-id={cfg.id}
          className={cn("hidden md:block absolute opacity-0", cfg.interactive ? "pointer-events-auto" : "select-none")}
          style={{ left: `${cfg.x}%`, top: `${cfg.y}%`, zIndex: cfg.zIndex }}
        >
          {cfg.interactive ? (
            <Sticker text={cfg.label} variant={cfg.variant} rotation={0} className="!static" />
          ) : (
            <div className={VARIANT_CLASS[cfg.variant]}>{cfg.label}</div>
          )}
        </div>
      ))}
      {MOBILE_STICKERS.map(cfg => (
        <div
          key={cfg.id}
          data-sticker-id={cfg.id}
          className={cn("block md:hidden absolute opacity-0", cfg.interactive ? "pointer-events-auto" : "select-none")}
          style={{ left: `${cfg.x}%`, top: `${cfg.y}%`, zIndex: cfg.zIndex }}
        >
          {cfg.interactive ? (
            <Sticker text={cfg.label} variant={cfg.variant} rotation={0} className="!static" />
          ) : (
            <div className={VARIANT_CLASS[cfg.variant]}>{cfg.label}</div>
          )}
        </div>
      ))}
    </div>
  );
}
