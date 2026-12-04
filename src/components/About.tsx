import { useEffect } from 'react';
import { animate, motion, useMotionValue } from 'framer-motion';
import { Sparkles, User } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Reveal, ScrollSection, SectionHeader, TechCard } from './MotionPrimitives';

const SETTLE_EASE = [0.16, 1, 0.3, 1] as const;

interface RingSpec {
  tilt: { x: number; y: number };
  start: { x: number; y: number; z: number };
  idleSeconds: number;
  reverse?: boolean;
  amberNode?: boolean;
}

const GYRO_RINGS: RingSpec[] = [
  { tilt: { x: 72, y: 0 }, start: { x: 720, y: -480, z: 540 }, idleSeconds: 10, amberNode: true },
  { tilt: { x: 0, y: 72 }, start: { x: -640, y: 540, z: -480 }, idleSeconds: 14, reverse: true },
  { tilt: { x: 58, y: -35 }, start: { x: 540, y: 640, z: -720 }, idleSeconds: 18, amberNode: true },
];

function GyroRing({ spec }: { spec: RingSpec }) {
  const rx = useMotionValue(spec.start.x);
  const ry = useMotionValue(spec.start.y);
  const rz = useMotionValue(spec.start.z);

  useEffect(() => {
    let idle: { stop: () => void } | undefined;
    let stopped = false;

    (async () => {
      const settle = { duration: 2.6, ease: SETTLE_EASE };
      await Promise.all([
        animate(rx, 0, settle),
        animate(ry, 0, settle),
        animate(rz, 0, settle),
      ]);
      if (stopped) return;
      idle = animate(rz, spec.reverse ? -360 : 360, {
        duration: spec.idleSeconds,
        repeat: Infinity,
        ease: 'linear',
      });
    })();

    return () => {
      stopped = true;
      idle?.stop();
    };
  }, [rx, ry, rz, spec]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-4 [transform-style:preserve-3d]"
      style={{ transform: `rotateX(${spec.tilt.x}deg) rotateY(${spec.tilt.y}deg)` }}
    >
      <motion.div
        className="absolute inset-0 rounded-full border border-[#B0C4DE]/35 [transform-style:preserve-3d]"
        style={{ rotateX: rx, rotateY: ry, rotateZ: rz }}
      >
        <span
          className={`absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full ${
            spec.amberNode
              ? 'bg-[#FFB703] shadow-[0_0_8px_rgba(255,183,3,0.9)]'
              : 'bg-[#F8F9FA] shadow-[0_0_8px_rgba(248,249,250,0.8)]'
          }`}
        />
      </motion.div>
    </div>
  );
}

export function About() {
  return (
    <ScrollSection id="about" label="ABOUT" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="About"
          title={portfolioData.about.headline}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
          {/* High-Tech Lunar Portrait Frame with 3D Gyroscope Rings */}
          <Reveal direction="left" className="lg:col-span-5">
            <TechCard className="aspect-[4/3] sm:aspect-[4/5] max-w-sm mx-auto sm:max-w-none w-full p-6 flex flex-col items-center justify-center text-center">
              {/* Gentle animated vertical lunar scan beam */}
              <motion.div
                aria-hidden="true"
                animate={{ y: ['-100%', '220%'] }}
                transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut', repeatDelay: 1.5 }}
                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#FFB703]/10 to-transparent"
              />

              {/* 3D Gyroscope Orbit Emblem (inspired by godHUBer OrbitAvatar) */}
              <div className="relative mb-6 flex h-24 w-24 items-center justify-center [perspective:800px]">
                <div className="relative flex h-full w-full items-center justify-center [transform-style:preserve-3d]">
                  {GYRO_RINGS.map((spec, i) => (
                    <GyroRing key={i} spec={spec} />
                  ))}
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-slate-300/25 bg-[#050A14]/80 text-[#FFB703] shadow-[0_0_24px_rgba(255,183,3,0.18)]">
                    <User className="h-9 w-9" />
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-slate-300/15 bg-[#050A14]/60 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#FFB703] mb-3">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFB703] animate-pulse" />
                <span>AI Student</span>
              </div>

              <p className="font-display text-lg font-semibold text-[#F8F9FA]">
                Manav Kale
              </p>
              <p className="mt-2 max-w-xs text-xs text-[#B0C4DE] leading-relaxed">
                {portfolioData.about.photoPlaceholderLabel}
              </p>
            </TechCard>
          </Reveal>

          {/* Editorial Narrative */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {portfolioData.about.paragraphs.map((paragraph, index) => (
              <Reveal key={index} direction="right" delay={index * 0.1}>
                <p className="text-[15px] sm:text-lg text-[#B0C4DE] leading-relaxed font-light">
                  {paragraph}
                </p>
              </Reveal>
            ))}

            <Reveal direction="up" delay={0.3}>
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TechCard className="p-5">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#FFB703]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Current Focus</span>
                  </div>
                  <p className="mt-2 font-display text-base font-semibold text-[#F8F9FA]">
                    Diploma in Artificial Intelligence
                  </p>
                  <p className="mt-0.5 text-sm text-[#B0C4DE]">Raisoni</p>
                </TechCard>

                <TechCard className="p-5">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#FFB703]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FFB703]" />
                    <span>Athletics & Discipline</span>
                  </div>
                  <p className="mt-2 font-display text-base font-semibold text-[#F8F9FA]">
                    Competitive Badminton
                  </p>
                  <p className="mt-0.5 text-sm text-[#B0C4DE]">Near state-level competition</p>
                </TechCard>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </ScrollSection>
  );
}
