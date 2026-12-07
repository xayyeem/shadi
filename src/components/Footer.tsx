import { weddingDetails } from '@/config/wedding';
import { SectionDivider } from './IslamicOrnament';

export function Footer() {
  return (
    <footer className="relative px-6 py-14 text-center border-t border-champagne/25">
      <SectionDivider className="mb-8 w-40" />

      <p className="text-[11px] tracking-[0.3em] uppercase text-champagne mb-6">
        RSVP
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-10 mb-10">
        {weddingDetails.rsvp.map((name) => (
          <p key={name} className="font-serif text-base text-emerald">
            {name}
          </p>
        ))}
      </div>

      <p className="text-xs italic text-charcoal/55">
        With Best Compliments From{' '}
        <span className="font-serif not-italic text-charcoal/80">
          {weddingDetails.compliments}
        </span>
      </p>
    </footer>
  );
}
