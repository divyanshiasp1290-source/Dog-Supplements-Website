import { useRef, useState, type MouseEvent, type ReactNode } from 'react';

interface TiltStageProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltStage({ children, className = '', maxTilt = 5 }: TiltStageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.innerWidth < 900
    ) {
      return;
    }

    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rx: Number((-py * maxTilt * 2).toFixed(2)),
      ry: Number((px * maxTilt * 2).toFixed(2)),
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, active: false });
  };

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${tilt.active ? 6 : 0}px)`,
        transition: tilt.active
          ? 'transform 140ms cubic-bezier(0.22, 1, 0.36, 1)'
          : 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)',
        transformStyle: 'preserve-3d',
      }}
    >
      {children}
    </div>
  );
}
