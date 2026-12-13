import { useCallback, useEffect, useRef } from 'react';

/**
 * Reusable lightweight 3D pointer-tilt & holographic glare hook.
 * Updates CSS custom properties (--rx, --ry, --px, --py, --glare-opacity)
 * without triggering React re-renders, and automatically skips touch/reduced-motion.
 */
export function usePointerTilt(maxDeg = 5) {
  const ref = useRef(null);
  const boundsRef = useRef(null);
  const rafRef = useRef(null);

  const reset = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--px', '50%');
    el.style.setProperty('--py', '50%');
    el.style.setProperty('--glare-opacity', '0');
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const onPointerMove = useCallback(
    (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      if (
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }

      const el = ref.current;
      if (!el) return;

      const measureEl = boundsRef.current || el;
      const rect = measureEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const ry = ((x - 0.5) * 2 * maxDeg).toFixed(2);
        const rx = ((0.5 - y) * 2 * maxDeg).toFixed(2);
        el.style.setProperty('--rx', `${rx}deg`);
        el.style.setProperty('--ry', `${ry}deg`);
        el.style.setProperty('--px', `${(x * 100).toFixed(1)}%`);
        el.style.setProperty('--py', `${(y * 100).toFixed(1)}%`);
        el.style.setProperty('--glare-opacity', '1');
      });
    },
    [maxDeg],
  );

  return {
    ref,
    boundsRef,
    tiltHandlers: {
      onPointerMove,
      onPointerLeave: reset,
      onPointerCancel: reset,
    },
  };
}
