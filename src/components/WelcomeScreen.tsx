import { motion, useReducedMotion } from 'framer-motion';

interface WelcomeScreenProps {
  onOpen: () => void;
}

export function WelcomeScreen({ onOpen }: WelcomeScreenProps) {
  const reduceMotion = useReducedMotion();

  const fade = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ivory px-6 text-center"
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
      transition={{ duration: 1.1, ease: 'easeInOut' }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-beige/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-beige/60 to-transparent" />

      <motion.svg
        viewBox="0 0 200 260"
        className="w-40 sm:w-48 mb-8"
        fill="none"
        aria-hidden="true"
        {...fade(0.1)}
      >
        <defs>
          <linearGradient id="welcomeArch" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D9BE8B" />
            <stop offset="100%" stopColor="#A8874F" />
          </linearGradient>
        </defs>
        <path
          d="M20 250 L20 110 C20 55 75 15 100 15 C125 15 180 55 180 110 L180 250"
          stroke="url(#welcomeArch)"
          strokeWidth="1.8"
        />
        <path
          d="M30 250 L30 114 C30 62 82 25 100 25 C118 25 170 62 170 114 L170 250"
          stroke="url(#welcomeArch)"
          strokeWidth="0.8"
          opacity="0.55"
        />
        <circle cx="100" cy="10" r="3" fill="#C5A46D" />
      </motion.svg>

      <motion.p
        lang="ar"
        dir="rtl"
        className="font-arabic text-3xl sm:text-4xl text-emerald leading-[1.9] mb-4"
        {...fade(0.6)}
      >
        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
      </motion.p>

      <motion.p
        className="text-sm italic text-charcoal/70 max-w-xs mx-auto mb-10"
        {...fade(1.3)}
      >
        In the name of Allah, the Most Gracious, the Most Merciful.
      </motion.p>

      <motion.p
        className="font-script text-2xl sm:text-3xl text-champagne mb-12"
        {...fade(2.1)}
      >
        “Two hearts, one beautiful journey, blessed by Allah.”
      </motion.p>

      <motion.button
        onClick={onOpen}
        className="group relative overflow-hidden border border-champagne/70 px-10 py-3.5 text-sm tracking-[0.25em] uppercase text-emerald hover:text-ivory transition-colors duration-500"
        {...fade(2.8)}
      >
        <span className="absolute inset-0 bg-emerald scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out" />
        <span className="relative">Open Invitation</span>
      </motion.button>
    </motion.div>
  );
}
