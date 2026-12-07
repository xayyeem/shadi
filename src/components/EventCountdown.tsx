import { useEffect, useState } from 'react';
import { FadeIn } from './FadeIn';
import { SectionDivider } from './IslamicOrnament';
import { weddingDetails } from '@/config/wedding';

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  started: boolean;
}

function getRemaining(target: Date): Remaining {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, started: true };
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1_000) % 60,
    started: false,
  };
}

function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-16 sm:w-20 border border-champagne/50 bg-white/70 py-3 sm:py-4">
        <span className="font-serif text-2xl sm:text-4xl text-emerald tabular-nums">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="mt-2 text-[10px] tracking-[0.25em] uppercase text-charcoal/60">
        {label}
      </span>
    </div>
  );
}

export function EventCountdown() {
  const [target] = useState(() => new Date(weddingDetails.date.eventDateUTC));
  const [remaining, setRemaining] = useState(() => getRemaining(target));

  useEffect(() => {
    const id = setInterval(() => setRemaining(getRemaining(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <section className="relative px-6 py-20 text-center bg-gradient-to-b from-transparent via-beige/40 to-transparent">
      <FadeIn>
        <p className="text-[11px] tracking-[0.4em] uppercase text-champagne mb-8">
          Save the Date
        </p>

        <p className="font-serif text-2xl text-emerald">{weddingDetails.date.day}</p>
        <p className="font-serif text-7xl sm:text-8xl my-2 gold-shimmer-text">
          {weddingDetails.date.dayNumber}
        </p>
        <p className="font-serif text-2xl text-emerald">
          {weddingDetails.date.month} {weddingDetails.date.year}
        </p>
        <p className="text-sm tracking-[0.2em] uppercase text-charcoal/70 mt-4">
          {weddingDetails.date.time}
        </p>
      </FadeIn>

      <FadeIn delay={0.2}>
        <SectionDivider className="my-12" />

        {remaining.started ? (
          <p className="font-script text-4xl text-champagne">The Celebration Has Begun</p>
        ) : (
          <div className="flex justify-center gap-3 sm:gap-5">
            <Unit value={remaining.days} label="Days" />
            <Unit value={remaining.hours} label="Hours" />
            <Unit value={remaining.minutes} label="Minutes" />
            <Unit value={remaining.seconds} label="Seconds" />
          </div>
        )}
      </FadeIn>
    </section>
  );
}
