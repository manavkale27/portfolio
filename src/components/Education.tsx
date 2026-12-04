import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Compass, GraduationCap, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Reveal, ScrambleText, ScrollSection, SectionHeader, TechCard } from './MotionPrimitives';
import { playEtherealChime } from './SoundController';

interface StarCoord {
  x: number;
  y: number;
  shortLabel: string;
  tag: string;
}

// Coordinates on a 360x280 celestial star chart (ordered from top-right Present to bottom-left Foundation)
const CONSTELLATION_NODES: StarCoord[] = [
  { x: 278, y: 56, shortLabel: 'Raisoni AI', tag: '01 · PRESENT' },
  { x: 186, y: 118, shortLabel: 'COPA', tag: '02 · VOCATIONAL' },
  { x: 122, y: 188, shortLabel: 'NIOS', tag: '03 · 10TH–12TH' },
  { x: 56, y: 234, shortLabel: 'JVM CBSE', tag: '04 · FOUNDATION' },
];

export function Education() {
  const items = portfolioData.education;
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const activeItem = items[activeIndex];
  const activeCoord = CONSTELLATION_NODES[activeIndex];

  const selectNode = (idx: number) => {
    const next = (idx + items.length) % items.length;
    setActiveIndex(next);
    playEtherealChime(587.33 + next * 75, 0.24, 0.032);
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(8);
    }
  };

  const stepNode = (delta: number) => {
    setActiveIndex((prev) => {
      const next = (prev + delta + items.length) % items.length;
      playEtherealChime(587.33 + next * 75, 0.24, 0.032);
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate(8);
      }
      return next;
    });
  };

  // Build SVG polyline path string connecting the 4 stars chronologically
  const fullPathD = CONSTELLATION_NODES.map(
    (pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`
  ).join(' ');

  return (
    <ScrollSection id="education" label="EDUCATION" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Education"
          title="Academic constellation."
          description="Select any star node on the celestial chart—or step along the trajectory—to inspect each stage of my educational path."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT PANEL: Interactive SVG Constellation Star Map */}
          <Reveal direction="left" className="lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-300/15 bg-gradient-to-br from-[#0D1B2A]/90 via-[#081220]/92 to-[#050A14]/95 p-5 sm:p-6 shadow-[0_18px_55px_rgba(2,5,11,0.68)]">
              {/* Top lunar hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B0C4DE]/40 to-transparent"
              />

              {/* Chart Header */}
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-300/10">
                <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#F8F9FA]">
                  <Compass className="h-4 w-4 text-[#FFB703]" />
                  <span>Star Chart</span>
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#FFB703]">
                  {activeCoord.tag}
                </span>
              </div>

              {/* Interactive SVG Constellation Canvas */}
              <div className="relative my-4 flex-1 flex items-center justify-center">
                <svg
                  viewBox="0 0 360 280"
                  className="w-full h-56 sm:h-64 lg:h-72 select-none overflow-visible"
                  role="img"
                  aria-label="Interactive education constellation map"
                >
                  <defs>
                    <radialGradient id="constellation-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="rgba(255, 183, 3, 0.35)" />
                      <stop offset="60%" stopColor="rgba(176, 196, 222, 0.08)" />
                      <stop offset="100%" stopColor="rgba(5, 10, 20, 0)" />
                    </radialGradient>
                    <linearGradient id="constellation-line" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FFB703" stopOpacity="0.9" />
                      <stop offset="55%" stopColor="#B0C4DE" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#778DA9" stopOpacity="0.3" />
                    </linearGradient>
                  </defs>

                  {/* Subtle astronomical coordinate rings & crosshairs */}
                  <g stroke="rgba(176, 196, 222, 0.09)" fill="none" strokeWidth="1">
                    <circle cx="180" cy="140" r="56" strokeDasharray="3 5" />
                    <circle cx="180" cy="140" r="108" strokeDasharray="4 8" />
                    <circle cx="180" cy="140" r="154" opacity="0.55" />
                    <line x1="16" y1="140" x2="344" y2="140" opacity="0.5" />
                    <line x1="180" y1="12" x2="180" y2="268" opacity="0.5" />
                  </g>

                  {/* Soft ambient glow centered behind the currently selected star */}
                  <motion.circle
                    animate={{ cx: activeCoord.x, cy: activeCoord.y }}
                    transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                    r="52"
                    fill="url(#constellation-glow)"
                  />

                  {/* Dim base constellation trace */}
                  <path
                    d={fullPathD}
                    fill="none"
                    stroke="rgba(176, 196, 222, 0.22)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />

                  {/* Illuminated active constellation trace */}
                  <motion.path
                    d={fullPathD}
                    fill="none"
                    stroke="url(#constellation-line)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeDasharray="420"
                    initial={{ strokeDashoffset: 420 }}
                    whileInView={{ strokeDashoffset: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                  />

                  {/* Animated energy pulse gliding along the star path */}
                  <circle r="2.6" fill="#FFFDF5">
                    <animateMotion dur="5.5s" repeatCount="indefinite" path={fullPathD} />
                  </circle>

                  {/* Interactive Rotating Reticle Locking onto Active Star */}
                  <motion.g
                    animate={{ x: activeCoord.x, y: activeCoord.y }}
                    transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                  >
                    <motion.circle
                      r="17"
                      fill="none"
                      stroke="#FFB703"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 14, ease: 'linear' }}
                    />
                  </motion.g>

                  {/* Clickable Star Nodes */}
                  {CONSTELLATION_NODES.map((node, idx) => {
                    const isActive = idx === activeIndex;
                    const isHovered = idx === hoveredIndex;
                    const item = items[idx];
                    return (
                      <g
                        key={item.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspect ${item.institution} - ${item.program}`}
                        onClick={() => selectNode(idx)}
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            selectNode(idx);
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        {/* Invisible larger hit target for comfortable click & touch */}
                        <circle cx={node.x} cy={node.y} r="24" fill="transparent" />

                        {/* Outer star halo */}
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isActive ? 11 : isHovered ? 9 : 6.5}
                          fill={isActive ? 'rgba(255, 183, 3, 0.25)' : 'rgba(176, 196, 222, 0.14)'}
                          className="transition-all duration-300"
                        />

                        {/* 4-point star or crisp node core */}
                        {isActive ? (
                          <path
                            d={`M ${node.x} ${node.y - 8} L ${node.x + 2} ${node.y - 2} L ${node.x + 8} ${node.y} L ${node.x + 2} ${node.y + 2} L ${node.x} ${node.y + 8} L ${node.x - 2} ${node.y + 2} L ${node.x - 8} ${node.y} L ${node.x - 2} ${node.y - 2} Z`}
                            fill="#FFB703"
                          />
                        ) : (
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r={isHovered ? 4.5 : 3.5}
                            fill={isHovered ? '#F8F9FA' : '#B0C4DE'}
                            className="transition-all duration-200"
                          />
                        )}

                        {/* Node label */}
                        <text
                          x={node.x}
                          y={node.y + 24}
                          textAnchor="middle"
                          className={`text-[10px] font-medium uppercase tracking-[0.14em] transition-colors ${
                            isActive
                              ? 'fill-[#FFB703]'
                              : isHovered
                                ? 'fill-[#F8F9FA]'
                                : 'fill-[#B0C4DE]/75'
                          }`}
                        >
                          {node.shortLabel}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Footer hint */}
              <div className="pt-3 border-t border-slate-300/10 flex items-center justify-between text-[11px] text-[#B0C4DE]/70">
                <span>Tap any star node</span>
                <span className="font-mono text-[#F8F9FA]">
                  0{activeIndex + 1} / 0{items.length}
                </span>
              </div>
            </div>
          </Reveal>

          {/* RIGHT PANEL: Morphing Deep-Dive Stage */}
          <Reveal direction="right" className="lg:col-span-7 flex flex-col">
            <TechCard maxTilt={4} className="flex-1 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                {/* Quick Stepper Bar */}
                <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-300/10">
                  <div className="flex flex-wrap gap-1.5">
                    {items.map((item, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => selectNode(idx)}
                          className={`relative isolate cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider transition-colors ${
                            active
                              ? 'text-[#050A14]'
                              : 'text-[#B0C4DE] hover:text-[#F8F9FA] border border-slate-300/15 bg-[#050A14]/45'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="edu-node-pill"
                              transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                              className="pointer-events-none absolute inset-0 z-0 rounded-full bg-[#FFB703]"
                            />
                          )}
                          <span className="relative z-10">0{idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Previous education milestone"
                      onClick={() => stepNode(-1)}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-300/15 bg-[#050A14]/60 text-[#B0C4DE] transition-colors hover:border-[#FFB703]/50 hover:text-[#FFB703] active:scale-95"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next education milestone"
                      onClick={() => stepNode(1)}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-300/15 bg-[#050A14]/60 text-[#B0C4DE] transition-colors hover:border-[#FFB703]/50 hover:text-[#FFB703] active:scale-95"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Morphing Detail Stage */}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2.5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FFB703]/35 bg-[#FFB703]/10 text-[#FFB703]">
                          <GraduationCap className="h-5 w-5" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            {activeItem.status === 'Current' && (
                              <span className="h-1.5 w-1.5 rounded-full bg-[#FFB703] animate-ping" />
                            )}
                            <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#FFB703]">
                              <ScrambleText text={activeItem.status} />
                            </span>
                          </div>
                          <p className="text-xs text-[#B0C4DE]/75 mt-0.5">
                            {activeItem.boardOrDetails}
                          </p>
                        </div>
                      </div>

                      <span className="rounded-full border border-slate-300/15 bg-[#050A14]/65 px-3.5 py-1.5 text-xs text-[#B0C4DE]">
                        {activeItem.timeframePlaceholder}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F8F9FA]">
                      {activeItem.program}
                    </h3>

                    <p className="mt-1.5 inline-flex items-center gap-2 text-base font-medium text-[#FFB703]/90">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{activeItem.institution}</span>
                    </p>

                    <div className="mt-6 pt-5 border-t border-slate-300/10">
                      <p className="text-sm sm:text-base text-[#B0C4DE] leading-relaxed">
                        {activeItem.description}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Trajectory Progress Bar */}
              <div className="mt-8 pt-4 border-t border-slate-300/10">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#B0C4DE]/65 mb-2">
                  <span>Trajectory Progress</span>
                  <span className="text-[#FFB703]">{activeCoord.tag}</span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-[#050A14]/80">
                  <motion.div
                    animate={{ width: `${((activeIndex + 1) / items.length) * 100}%` }}
                    transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#B0C4DE] to-[#FFB703]"
                  />
                </div>
              </div>
            </TechCard>
          </Reveal>
        </div>
      </div>
    </ScrollSection>
  );
}
