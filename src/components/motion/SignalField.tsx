'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { cn } from '@/lib/utils';

interface SignalFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
  /** Peak opacity of the field once active. 0-1. */
  strength?: number;
  as?: 'div' | 'section';
}

/**
 * Shared reactive "signal field" primitive — a soft purple energy field that
 * tracks the pointer within its bounds. Purple emerges on interaction and
 * fades back to near-black at rest.
 *
 * Deliberately DOM-only: pointer position is written straight to CSS custom
 * properties on the element (no React state, no per-frame rerenders).
 * Skips all listeners on coarse-pointer (touch) devices and respects
 * prefers-reduced-motion (handled in CSS — the field sits at a fixed low
 * opacity there instead of tracking).
 */
const SignalField = forwardRef<HTMLElement, SignalFieldProps>(function SignalField(
  { children, className, strength = 1, as = 'div', ...rest },
  forwardedRef
) {
  const ref = useRef<HTMLElement>(null);
  useImperativeHandle(forwardedRef, () => ref.current as HTMLElement);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (coarse || reducedMotion) return;

    el.style.setProperty('--signal-strength', String(strength));

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty('--signal-x', `${x}%`);
      el.style.setProperty('--signal-y', `${y}%`);
    };
    const onEnter = () => el.classList.add('is-active');
    const onLeave = () => el.classList.remove('is-active');

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [strength]);

  const Comp = as as React.ElementType;
  return (
    <Comp ref={ref} className={cn('signal-field', className)} {...rest}>
      {children}
    </Comp>
  );
});

export default SignalField;
