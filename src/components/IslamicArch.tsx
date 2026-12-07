import type { ReactNode } from 'react';

export function IslamicArch({ children }: { children?: ReactNode }) {
  return (
    <div className="relative w-full max-w-md mx-auto">
      <svg
        viewBox="0 0 400 560"
        className="w-full h-auto"
        fill="none"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="archGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D9BE8B" />
            <stop offset="50%" stopColor="#C5A46D" />
            <stop offset="100%" stopColor="#A8874F" />
          </linearGradient>
        </defs>
        <path
          d="M40 540 L40 220 C40 120 120 40 200 40 C280 40 360 120 360 220 L360 540"
          stroke="url(#archGold)"
          strokeWidth="2.5"
        />
        <path
          d="M54 540 L54 224 C54 130 130 54 200 54 C270 54 346 130 346 224 L346 540"
          stroke="url(#archGold)"
          strokeWidth="1"
          opacity="0.6"
        />
        <g fill="#C5A46D">
          <circle cx="200" cy="30" r="4" />
          <circle cx="200" cy="14" r="2.2" opacity="0.7" />
          <path d="M200 0 L206 8 L200 16 L194 8 Z" opacity="0.85" />
        </g>
        <g stroke="#C5A46D" strokeWidth="1" opacity="0.8">
          <circle cx="40" cy="540" r="5" fill="none" />
          <circle cx="360" cy="540" r="5" fill="none" />
        </g>
      </svg>
      {children && (
        <div className="absolute inset-0 flex items-center justify-center px-10">
          {children}
        </div>
      )}
    </div>
  );
}
