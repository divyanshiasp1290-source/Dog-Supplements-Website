import { useEffect, useRef, useState } from 'react';

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  intensity?: number;
  loading?: 'eager' | 'lazy';
}

export function ParallaxImage({
  src,
  alt,
  className = '',
  intensity = 18,
  loading = 'lazy',
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.innerWidth < 900
    ) {
      return undefined;
    }

    let frameId = 0;

    const update = () => {
      frameId = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportMid = window.innerHeight / 2;
      const elMid = rect.top + rect.height / 2;
      const normalized = Math.max(-1, Math.min(1, (elMid - viewportMid) / window.innerHeight));
      setOffset(Number((normalized * intensity).toFixed(2)));
    };

    const onScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [intensity]);

  return (
    <div
      ref={containerRef}
      style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        className={className}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '108%',
          objectFit: 'cover',
          transform: `translate3d(0, ${offset}px, 0) scale(1.04)`,
          transition: 'transform 120ms linear',
          willChange: 'transform',
        }}
      />
    </div>
  );
}
