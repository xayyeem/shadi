export function IslamicOrnament({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 40" fill="none" className={className} aria-hidden="true">
      <line x1="0" y1="20" x2="70" y2="20" stroke="#C5A46D" strokeWidth="0.75" />
      <line x1="130" y1="20" x2="200" y2="20" stroke="#C5A46D" strokeWidth="0.75" />
      <g stroke="#C5A46D" strokeWidth="0.9">
        <path d="M100 6 L112 20 L100 34 L88 20 Z" fill="none" />
        <path d="M88 20 L76 12 L76 28 Z" fill="none" />
        <path d="M112 20 L124 12 L124 28 Z" fill="none" />
        <circle cx="100" cy="20" r="3" fill="#C5A46D" stroke="none" />
      </g>
      <circle cx="72" cy="20" r="1.6" fill="#C5A46D" />
      <circle cx="128" cy="20" r="1.6" fill="#C5A46D" />
    </svg>
  );
}

export function SectionDivider({ className = '' }: { className?: string }) {
  return <IslamicOrnament className={`w-48 mx-auto ${className}`} />;
}

export function FloralSprig({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <g stroke="#C5A46D" strokeWidth="0.9" fill="none">
        <path d="M60 110 C58 80 55 60 60 30" />
        <path d="M60 90 C48 84 40 74 40 62 C50 66 58 74 60 90 Z" />
        <path d="M60 70 C72 64 80 54 80 42 C70 46 62 54 60 70 Z" />
        <path d="M60 52 C50 48 46 40 46 30 C54 34 58 40 60 52 Z" />
      </g>
      <circle cx="60" cy="26" r="5" fill="#C5A46D" opacity="0.85" />
      <circle cx="42" cy="26" r="3" fill="#C5A46D" opacity="0.5" />
      <circle cx="78" cy="38" r="2.5" fill="#C5A46D" opacity="0.5" />
    </svg>
  );
}
