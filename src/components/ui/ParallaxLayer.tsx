'use client';

import React, { useEffect, useRef } from 'react';

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}

/**
 * Lightweight GPU-composited scroll parallax wrapper.
 * Automatically disabled on mobile viewports (<768px) and when
 * prefers-reduced-motion: reduce is active.
 */
export function ParallaxLayer({
  children,
  className = '',
  speed = 0.08,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    if (prefersReduced || !isDesktop) return;

    el.style.willChange = 'transform';
    let ticking = false;
    const update = () => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * speed;
      const clamped = Math.max(-36, Math.min(36, offset));
      el.style.transform = `translate3d(0, ${clamped.toFixed(1)}px, 0)`;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      el.style.willChange = '';
    };
  }, [speed]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
