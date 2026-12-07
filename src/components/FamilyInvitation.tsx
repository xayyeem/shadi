import { FadeIn } from './FadeIn';
import { weddingDetails } from '@/config/wedding';
import { SectionDivider } from './IslamicOrnament';

export function FamilyInvitation() {
  return (
    <section className="relative px-6 py-20">
      <div className="max-w-2xl mx-auto">
        <FadeIn>
          <SectionDivider className="mb-10" />
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="relative border border-champagne/50 bg-white/60 px-8 py-12 sm:px-14 sm:py-16 text-center shadow-[0_10px_40px_rgba(197,164,109,0.12)]">
            <span className="absolute inset-2 border border-champagne/30 pointer-events-none" />
            <span className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-10 h-10 rotate-45 border-t border-l border-champagne/60 bg-ivory" />
            <span className="absolute -bottom-[5px] left-1/2 -translate-x-1/2 w-10 h-10 rotate-45 border-b border-r border-champagne/60 bg-ivory" />

            <p className="text-[11px] tracking-[0.35em] uppercase text-champagne mb-8">
              With the blessing of Allah
            </p>

            <p className="font-serif text-lg sm:text-2xl leading-relaxed text-charcoal">
              {weddingDetails.hosts}
            </p>
            <p className="text-sm text-charcoal/60 mt-2 mb-8">cordially invite you to</p>

            <p className="text-sm sm:text-base leading-loose text-charcoal/85">
              the Walima ceremony of their beloved son
            </p>
            <p className="font-serif text-2xl sm:text-3xl text-emerald my-3">
              {weddingDetails.groom}
            </p>
            <p className="text-sm italic text-charcoal/60 mb-6">{weddingDetails.groomFamily}</p>

            <p className="font-script text-3xl text-champagne my-4">with</p>

            <p className="font-serif text-2xl sm:text-3xl text-emerald mb-3">
              {weddingDetails.bride}
            </p>
            <p className="text-sm italic text-charcoal/60">{weddingDetails.brideFamily}</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
