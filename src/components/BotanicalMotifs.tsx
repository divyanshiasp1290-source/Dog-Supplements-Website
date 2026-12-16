import { useId } from 'react';

interface BotanicalProps {
  className?: string;
}

export function BotanicalSprig({ className = '' }: BotanicalProps) {
  return (
    <svg className={className} viewBox="0 0 260 340" fill="none" aria-hidden="true">
      <path
        d="M36 320C58 238 112 152 216 44"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M94 226C66 208 50 182 54 152C82 158 102 184 94 226Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M116 196C148 208 178 202 198 180C172 166 138 172 116 196Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M144 152C120 132 108 106 114 78C140 88 154 118 144 152Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M168 118C198 124 224 114 240 90C214 82 186 92 168 118Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M190 76C174 58 170 36 178 16C198 28 204 52 190 76Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
    </svg>
  );
}

export function BotanicalCrest({ className = '' }: BotanicalProps) {
  return (
    <svg className={className} width="84" height="24" viewBox="0 0 84 24" fill="none" aria-hidden="true">
      <line x1="0" y1="12" x2="28" y2="12" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <path d="M42 4C44.5 8 44.5 16 42 20C39.5 16 39.5 8 42 4Z" stroke="currentColor" strokeWidth="1.1" />
      <path d="M34 12C37 9.5 40 9.5 42 12C40 14.5 37 14.5 34 12Z" stroke="currentColor" strokeWidth="1" />
      <path d="M50 12C47 9.5 44 9.5 42 12C44 14.5 47 14.5 50 12Z" stroke="currentColor" strokeWidth="1" />
      <line x1="56" y1="12" x2="84" y2="12" stroke="currentColor" strokeWidth="1" opacity="0.55" />
    </svg>
  );
}

export function CircularStamp({ className = '' }: BotanicalProps) {
  const pathId = useId();

  return (
    <svg className={className} viewBox="0 0 140 140" fill="none" aria-hidden="true">
      <defs>
        <path
          id={pathId}
          d="M 70, 70 m -48, 0 a 48,48 0 1,1 96,0 a 48,48 0 1,1 -96,0"
        />
      </defs>
      <circle cx="70" cy="70" r="64" stroke="currentColor" strokeWidth="0.8" opacity="0.45" />
      <circle cx="70" cy="70" r="34" stroke="currentColor" strokeWidth="0.7" opacity="0.35" />
      <path
        d="M70 53C74 60 74 79 70 86C66 79 66 60 70 53Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M61 70C65 65 68 65 70 70C68 74 65 74 61 70Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M79 70C75 65 72 65 70 70C72 74 75 74 79 70Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <text
        fill="currentColor"
        fontSize="8.8"
        fontFamily="DM Sans, sans-serif"
        fontWeight="600"
        letterSpacing="2.8"
      >
        <textPath href={`#${pathId}`} startOffset="0%">
          ALDER &amp; HOUND · EVERYDAY WELLNESS ·
        </textPath>
      </text>
    </svg>
  );
}

interface WaveDividerProps {
  fillColor: string;
  backgroundColor?: string;
  flip?: boolean;
}

export function WaveDivider({
  fillColor,
  backgroundColor = 'transparent',
  flip = false,
}: WaveDividerProps) {
  return (
    <div
      style={{
        backgroundColor,
        lineHeight: 0,
        overflow: 'hidden',
        transform: flip ? 'scaleY(-1)' : undefined,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        style={{ display: 'block', width: '100%', height: 'clamp(34px, 4.5vw, 68px)' }}
      >
        <path
          d="M0,38 C320,78 620,-6 960,30 C1180,52 1330,48 1440,26 L1440,72 L0,72 Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
}
