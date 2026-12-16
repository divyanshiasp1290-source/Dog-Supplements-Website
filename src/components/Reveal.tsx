import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  variant?: 'rise' | 'mask';
}

export function Reveal({
  children,
  className = '',
  delayMs = 0,
  variant = 'rise',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px 36px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const variantClass = variant === 'mask' ? 'reveal-mask' : 'reveal';
  const visibleClass = variant === 'mask' ? 'reveal-mask--visible' : 'reveal--visible';

  return (
    <div
      ref={ref}
      className={`${variantClass}${visible ? ` ${visibleClass}` : ''}${className ? ` ${className}` : ''}`}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
