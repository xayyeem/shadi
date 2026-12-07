import { motion, useReducedMotion } from 'framer-motion';
import { weddingDetails } from '@/config/wedding';
import { IslamicArch } from './IslamicArch';
import { FloralSprig, SectionDivider } from './IslamicOrnament';

export function InvitationHero() {
  const reduceMotion = useReducedMotion();

  const rise = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-40px' },
          transition: { duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center overflow-hidden">
      <FloralSprig className="absolute left-2 top-16 w-16 sm:w-24 opacity-50" />
      <FloralSprig className="absolute right-2 top-16 w-16 sm:w-24 opacity-50 -scale-x-100" />

      <motion.p
        className="text-xs tracking-[0.4em] uppercase text-champagne mb-4"
        {...rise(0)}
      >
        {weddingDetails.ceremony}
      </motion.p>

      <motion.p
        className="text-sm italic text-charcoal/60 max-w-xs mx-auto mb-12"
        {...rise(0.15)}
      >
        “With gratitude to Allah and blessings from our families”
      </motion.p>

      <motion.div {...rise(0.3)} className="w-full">
        <IslamicArch>
          <div className="py-10">
            <motion.h1
              className="font-serif text-4xl sm:text-5xl text-emerald leading-tight"
              {...rise(0.5)}
            >
              {weddingDetails.groom}
            </motion.h1>

            <motion.p className="font-script text-5xl text-champagne my-6" {...rise(0.75)}>
              &
            </motion.p>

            <motion.h1
              className="font-serif text-4xl sm:text-5xl text-emerald leading-tight"
              {...rise(1)}
            >
              {weddingDetails.bride}
            </motion.h1>
          </div>
        </IslamicArch>
      </motion.div>

      <SectionDivider className="my-10" />

      <motion.p
        className="text-sm sm:text-base text-charcoal/75 max-w-md mx-auto leading-relaxed"
        {...rise(1.2)}
      >
        Together with their families, they request the honour of your presence
        at their Walima celebration.
      </motion.p>
    </section>
  );
}
