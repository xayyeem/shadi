import { useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Particle {
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

export function GoldenParticles({ count = 24 }: { count?: number }) {
  const reduceMotion = useReducedMotion();

  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: `${(i * 37.7) % 100}%`,
        top: `${(i * 61.3) % 100}%`,
        size: 2 + ((i * 7) % 4),
        duration: 6 + ((i * 13) % 8),
        delay: (i * 0.83) % 6,
        opacity: 0.25 + ((i * 11) % 40) / 100,
      })),
    [count]
  );

  if (reduceMotion) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-champagne"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animation: `floatParticle ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes floatParticle {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(6px, -18px); }
        }
      `}</style>
    </div>
  );
}
