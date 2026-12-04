import { BookOpen, Compass, Sparkles, User } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Reveal, ScrollSection, SectionHeader, TechCard } from './MotionPrimitives';

interface RingSpec {
  tilt: { x: number; y: number };
  idleSeconds: number;
  reverse?: boolean;
  amberNode?: boolean;
}

const GYRO_RINGS: RingSpec[] = [
  { tilt: { x: 72, y: 0 }, idleSeconds: 10, amberNode: true },
  { tilt: { x: 0, y: 72 }, idleSeconds: 14, reverse: true },
  { tilt: { x: 58, y: -35 }, idleSeconds: 18, amberNode: true },
];

const JOURNEY_TAGS = ['Raisoni AI', 'COPA Diploma', 'NIOS (10th–12th)', 'JVM CBSE', 'Badminton'];

function GyroRing({ spec }: { spec: RingSpec }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-4 [transform-style:preserve-3d]"
      style={{ transform: `rotateX(${spec.tilt.x}deg) rotateY(${spec.tilt.y}deg)` }}
    >
      <div
        className="holo-gyro-ring absolute inset-0 rounded-full border border-[#B0C4DE]/35 [transform-style:preserve-3d]"
        style={{
          animation: `holoSpin ${spec.idleSeconds}s linear infinite ${spec.reverse ? 'reverse' : 'normal'}`,
        }}
      >
        <span
          className={`absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full ${
            spec.amberNode
              ? 'bg-[#FFB703] shadow-[0_0_8px_rgba(255,183,3,0.9)]'
              : 'bg-[#F8F9FA] shadow-[0_0_8px_rgba(248,249,250,0.8)]'
          }`}
        />
      </div>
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

        {/* Cohesive Elevated About Frame Div */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-300/15 bg-gradient-to-br from-[#0D1B2A]/90 via-[#091423]/88 to-[#050A14]/92 p-5 sm:p-8 lg:p-10 shadow-[0_20px_70px_rgba(2,5,11,0.72)]">
          {/* Subtle top lunar horizon glint */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFB703]/55 to-transparent"
          />

          {/* Subtle corner HUD brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 h-4 w-4 border-t border-l border-[#B0C4DE]/30"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b border-r border-[#FFB703]/35"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
            {/* High-Tech Lunar Portrait Frame with 3D Gyroscope Rings */}
            <Reveal direction="left" className="lg:col-span-5">
              <TechCard className="aspect-[4/3] sm:aspect-[4/5] max-w-sm mx-auto sm:max-w-none w-full p-6 flex flex-col items-center justify-center text-center">
                {/* 3D Gyroscope + Holographic Portrait Rings */}
                <div className="relative mb-6 flex h-24 w-24 items-center justify-center [perspective:800px]">
                  <span aria-hidden="true" className="holo-ring" />
                  <span aria-hidden="true" className="holo-ring holo-ring-rev" />
                  <span aria-hidden="true" className="holo-scan" />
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

            {/* Framed Editorial Biography Div + Highlight Cards */}
            <div className="lg:col-span-7 space-y-5">
              <Reveal direction="right">
                <TechCard maxTilt={3.5} className="p-5 sm:p-7">
                  <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-300/10">
                    <div className="inline-flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300/15 bg-[#050A14]/70 text-[#FFB703]">
                        <BookOpen className="h-4 w-4" />
                      </span>
                      <span className="font-display text-xs uppercase tracking-[0.2em] text-[#F8F9FA]">
                        Profile & Journey
                      </span>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#B0C4DE]/60">
                      01 // BIO
                    </span>
                  </div>

                  <div className="space-y-4">
                    {portfolioData.about.paragraphs.map((paragraph, index) => (
                      <Reveal key={index} direction="right" delay={index * 0.08}>
                        <div className="relative pl-4 border-l border-[#B0C4DE]/20 hover:border-[#FFB703]/65 transition-colors duration-300">
                          <p className="text-[15px] sm:text-base text-[#B0C4DE] leading-relaxed font-light">
                            {paragraph}
                          </p>
                        </div>
                      </Reveal>
                    ))}
                  </div>

                  {/* Journey Pill Strip */}
                  <div className="mt-6 pt-5 border-t border-slate-300/10 flex flex-wrap gap-2">
                    {JOURNEY_TAGS.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-300/15 bg-[#050A14]/65 px-3 py-1 text-[11px] font-medium text-[#B0C4DE] transition-colors hover:border-[#FFB703]/45 hover:text-[#FFB703]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </TechCard>
              </Reveal>

              <Reveal direction="up" delay={0.2}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                      <Compass className="h-3.5 w-3.5" />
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
      </div>
    </ScrollSection>
  );
}
