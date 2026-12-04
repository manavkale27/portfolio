import { AnimatePresence, motion } from 'framer-motion';
import { LighthouseBeacon } from './LighthouseBeacon';

interface CinematicIntroProps {
  introDone: boolean;
}

export function CinematicIntro({ introDone }: CinematicIntroProps) {
  return (
    <AnimatePresence>
      {!introDone && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-[45] flex flex-col items-center justify-center overflow-hidden bg-[#02050B] px-6"
        >
          {/* Cinema widescreen top & bottom letterbox bars */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute top-0 inset-x-0 z-20 h-9 sm:h-14 bg-black border-b border-white/[0.05]"
          />
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute bottom-0 inset-x-0 z-20 h-9 sm:h-14 bg-black border-t border-white/[0.05]"
          />

          {/* Tranquil abyssal night backdrop & soft drifting sea mist */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 44%, rgba(20, 36, 58, 0.32) 0%, rgba(7, 14, 24, 0.78) 46%, rgba(2, 5, 11, 0.98) 80%)',
            }}
          />
          <div className="animate-mist-slow pointer-events-none absolute -left-1/4 top-[22%] h-64 w-[150%] bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(148,176,210,0.09)_0%,transparent_72%)]" />

          {/* Grand Glossy Cinema Lighthouse Portal */}
          <div className="relative mb-7 sm:mb-9 flex items-center justify-center">
            {/* CSS spin rings so AnimatePresence exit unmounts immediately without waiting on infinite JS animations */}
            <div className="pointer-events-none absolute -inset-5 sm:-inset-7 rounded-full border border-dashed border-[#B0C4DE]/18 animate-[spin_42s_linear_infinite]">
              <span className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#FFB703]/85 shadow-[0_0_8px_rgba(255,183,3,0.85)]" />
            </div>

            <div className="pointer-events-none absolute -inset-10 sm:-inset-12 rounded-full border border-[#B0C4DE]/[0.07] animate-[spin_64s_linear_infinite_reverse]" />

            <motion.div
              layoutId="brand-lighthouse-logo"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
              className="h-64 w-64 sm:h-96 sm:w-96 md:h-[26rem] md:w-[26rem]"
            >
              <LighthouseBeacon variant="intro" className="h-full w-full" />
            </motion.div>
          </div>

          {/* Serene Movie-Title Typography */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 text-center"
          >
            <p className="font-display text-lg sm:text-2xl font-medium uppercase tracking-[0.44em] text-[#E6EEF7] drop-shadow-[0_0_18px_rgba(226,238,252,0.22)]">
              MANAV KALE
            </p>
            <div className="mx-auto mt-3.5 h-px w-44 sm:w-60 bg-gradient-to-r from-transparent via-[#FFB703]/65 to-transparent" />
            <p className="mt-3 text-[10px] sm:text-xs uppercase tracking-[0.36em] text-[#B0C4DE]/60">
              AI · Engineering · Craft
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
