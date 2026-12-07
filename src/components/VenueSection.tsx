import { MapPin } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { weddingDetails } from '@/config/wedding';

export function VenueSection() {
  return (
    <section className="px-6 py-20 text-center">
      <FadeIn>
        <p className="text-[11px] tracking-[0.4em] uppercase text-champagne mb-10">The Venue</p>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="relative max-w-sm mx-auto">
          <svg
            viewBox="0 0 340 380"
            className="w-full h-auto"
            fill="none"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="venueArch" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#D9BE8B" />
                <stop offset="100%" stopColor="#A8874F" />
              </linearGradient>
            </defs>
            <path
              d="M30 370 L30 140 C30 70 95 25 170 25 C245 25 310 70 310 140 L310 370"
              stroke="url(#venueArch)"
              strokeWidth="2"
            />
            <path
              d="M42 370 L42 144 C42 80 103 37 170 37 C237 37 298 80 298 144 L298 370"
              stroke="url(#venueArch)"
              strokeWidth="0.8"
              opacity="0.5"
            />
            <circle cx="170" cy="16" r="3.5" fill="#C5A46D" />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center px-12 text-center">
            <span className="w-12 h-12 rounded-full border border-champagne/60 flex items-center justify-center mb-5 bg-white/70">
              <MapPin className="w-5 h-5 text-champagne" strokeWidth={1.5} />
            </span>
            <h2 className="font-serif text-3xl text-emerald mb-3">
              {weddingDetails.venue.name}
            </h2>
            <p className="text-sm text-charcoal/70 leading-relaxed">
              {weddingDetails.venue.address}
            </p>
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={0.2}>
        <a
          href={weddingDetails.venue.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative mt-10 inline-block overflow-hidden border border-champagne/70 px-10 py-3.5 text-sm tracking-[0.2em] uppercase text-emerald hover:text-ivory transition-colors duration-500"
        >
          <span className="absolute inset-0 bg-emerald scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out" />
          <span className="relative">Get Directions</span>
        </a>
      </FadeIn>
    </section>
  );
}
