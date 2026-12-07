import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { WelcomeScreen } from '@/components/WelcomeScreen';
import { InvitationHero } from '@/components/InvitationHero';
import { FamilyInvitation } from '@/components/FamilyInvitation';
import { EventCountdown } from '@/components/EventCountdown';
import { VenueSection } from '@/components/VenueSection';
import { HeartfeltInvitation } from '@/components/HeartfeltInvitation';
import { BlessingsSection } from '@/components/BlessingsSection';
import { MusicToggle } from '@/components/MusicToggle';
import { Footer } from '@/components/Footer';
import { GoldenParticles } from '@/components/GoldenParticles';

export default function App() {
  const [opened, setOpened] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative min-h-screen bg-ivory overflow-x-hidden">
      <AnimatePresence>
        {!opened && <WelcomeScreen key="welcome" onOpen={() => setOpened(true)} />}
      </AnimatePresence>

      {opened && (
        <motion.main
          initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <GoldenParticles />
          <MusicToggle />

          <InvitationHero />
          <FamilyInvitation />
          <EventCountdown />
          <VenueSection />
          <HeartfeltInvitation />
          <BlessingsSection />
          <Footer />
        </motion.main>
      )}
    </div>
  );
}
