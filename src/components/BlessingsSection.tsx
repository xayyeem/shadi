import { FadeIn } from './FadeIn';
import { weddingDetails } from '@/config/wedding';
import { SectionDivider } from './IslamicOrnament';

export function BlessingsSection() {
  return (
    <section className="relative px-6 py-24 text-center bg-gradient-to-b from-transparent via-emerald/[0.04] to-transparent">
      <FadeIn>
        <p
          lang="ar"
          dir="rtl"
          className="font-arabic text-2xl sm:text-3xl text-emerald leading-[2.1] max-w-2xl mx-auto"
        >
          بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
        </p>
      </FadeIn>

      <FadeIn delay={0.2}>
        <p className="text-sm italic text-charcoal/70 max-w-md mx-auto mt-8 leading-relaxed">
          “May Allah bless you both, shower His blessings upon you, and unite
          you in goodness.”
        </p>
      </FadeIn>

      <FadeIn delay={0.3}>
        <SectionDivider className="my-14" />
      </FadeIn>

      <FadeIn delay={0.35}>
        <p className="font-script text-4xl sm:text-5xl text-champagne">
          {weddingDetails.groom} &amp; {weddingDetails.bride}
        </p>
        <p className="font-serif text-lg text-emerald mt-4 tracking-wide">
          29 December 2026
        </p>
      </FadeIn>
    </section>
  );
}
