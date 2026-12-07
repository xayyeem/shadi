import { FadeIn } from './FadeIn';
import { FloralSprig, SectionDivider } from './IslamicOrnament';

export function HeartfeltInvitation() {
  return (
    <section className="relative px-6 py-24 text-center overflow-hidden">
      <FloralSprig className="absolute left-4 bottom-10 w-20 opacity-40" />
      <FloralSprig className="absolute right-4 bottom-10 w-20 opacity-40 -scale-x-100" />

      <FadeIn>
        <SectionDivider className="mb-12" />
      </FadeIn>

      <FadeIn delay={0.1}>
        <p className="font-serif text-2xl sm:text-3xl text-emerald max-w-xl mx-auto leading-relaxed">
          “With hearts full of gratitude to Allah, we joyfully invite you to
          share in this blessed celebration.”
        </p>
      </FadeIn>

      <FadeIn delay={0.25}>
        <p className="font-script text-3xl text-champagne mt-10">
          “Your presence and duas will make our happiness complete.”
        </p>
      </FadeIn>
    </section>
  );
}
