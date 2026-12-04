import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { playEtherealChime, playRandomHoverNote } from './SoundController';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%*';

interface ScrambleTextProps {
  text: string;
  className?: string;
}

/**
 * Codrops-style scramble decode text: animates through glyphs on scroll into view
 * and lightly re-decodes on pointer hover.
 */
export function ScrambleText({ text, className = '' }: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  const timerRef = useRef<number>(0);

  const runScramble = () => {
    window.clearInterval(timerRef.current);
    let iteration = 0;
    timerRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) return text[index];
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          })
          .join('')
      );
      iteration += 0.6;
      if (iteration >= text.length) {
        window.clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 26);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          runScramble();
          obs.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      window.clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span ref={ref} onMouseEnter={runScramble} className={className}>
      {display}
    </span>
  );
}

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
  direction?: 'up' | 'left' | 'right' | 'scale' | 'roll';
}

/**
 * GPU-friendly 3D flip-up + directional slide entrance that unobserves immediately
 * and clears will-change after settling so scrolling stays locked at 60 FPS.
 */
export function Reveal({
  children,
  delay = 0,
  className = '',
  yOffset = 22,
  direction = 'up',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [settled, setSettled] = useState(false);
  const isSmallScreen = typeof window !== 'undefined' && window.innerWidth < 768;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(el);
          }
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px 48px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Guaranteed cleanup of will-change even if transitionend doesn't fire
  useEffect(() => {
    if (!visible || settled) return;
    const id = window.setTimeout(() => setSettled(true), isSmallScreen ? 850 : 1200);
    return () => window.clearTimeout(id);
  }, [visible, settled, isSmallScreen]);

  if (direction === 'roll') {
    return (
      <div
        ref={ref}
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14px, 0)',
          transitionProperty: 'transform, opacity',
          transitionDuration: '520ms',
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          transitionDelay: `${Math.round(delay * 1000)}ms`,
        }}
        className={className}
      >
        {children}
      </div>
    );
  }

  const hOffset = isSmallScreen ? 16 : 30;
  const vOffset = isSmallScreen ? 14 : yOffset;

  const hiddenTransform = isSmallScreen
    ? direction === 'left'
      ? `translate3d(-${hOffset}px, 0, 0)`
      : direction === 'right'
        ? `translate3d(${hOffset}px, 0, 0)`
        : `translate3d(0, ${vOffset}px, 0)`
    : direction === 'left'
      ? `perspective(1000px) translate3d(-${hOffset}px, 0, 0) rotateY(8deg)`
      : direction === 'right'
        ? `perspective(1000px) translate3d(${hOffset}px, 0, 0) rotateY(-8deg)`
        : direction === 'scale'
          ? 'perspective(1000px) translate3d(0, 14px, 0) rotateX(-12deg) scale(0.96)'
          : `perspective(1000px) translate3d(0, ${vOffset}px, 0) rotateX(-12deg)`;

  return (
    <div
      ref={ref}
      onTransitionEnd={() => setSettled(true)}
      style={{
        opacity: visible ? 1 : 0,
        transform: settled
          ? 'none'
          : visible
            ? 'translate3d(0, 0, 0)'
            : hiddenTransform,
        transformOrigin: '50% 100%',
        transitionProperty: 'transform, opacity',
        transitionDuration: isSmallScreen ? '500ms' : '680ms',
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: `${Math.round((isSmallScreen ? delay * 0.4 : delay * 0.65) * 1000)}ms`,
        willChange: settled ? 'auto' : 'transform, opacity',
      }}
      className={className}
    >
      {children}
    </div>
  );
}

interface ScrollSectionProps {
  id: string;
  label?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Zero-listener section wrapper with a static editorial watermark
 * so 7 sections don't run competing scroll springs on integrated GPUs.
 */
export function ScrollSection({ id, label, className = '', children }: ScrollSectionProps) {
  return (
    <section id={id} className={`relative overflow-x-clip ${className}`}>
      {label && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-10 sm:top-14 left-0 -z-10 select-none whitespace-nowrap font-display text-[clamp(3rem,14vw,11rem)] font-bold uppercase leading-none tracking-[-0.04em] text-[#B0C4DE]/[0.035]"
        >
          {label}
        </span>
      )}
      {children}
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  const lineRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = lineRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={lineRef} className="mb-9 sm:mb-12 md:mb-16 max-w-2xl">
      <div className="inline-flex items-center gap-3 mb-2.5 sm:mb-3">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FFB703] shadow-[0_0_8px_rgba(255,183,3,0.9)]" />
        <span
          style={{
            transform: inView ? 'scaleX(1)' : 'scaleX(0)',
            transformOrigin: 'left',
            transition: 'transform 850ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="h-px w-8 sm:w-10 bg-gradient-to-r from-[#FFB703] to-[#B0C4DE]/60"
        />
        <Reveal direction="left" delay={0.04}>
          <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#FFB703]">
            <ScrambleText text={eyebrow} />
          </span>
        </Reveal>
      </div>
      <Reveal direction="up" delay={0.08}>
        <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#F8F9FA]">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal direction="up" delay={0.14}>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-[#B0C4DE] leading-relaxed">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}

interface TechCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * 3D mouse-tilting glass card with pointer-tracking lunar/amber glare,
 * inner 3D depth elevation, and optional subtle Web Audio chime on mouse hover.
 */
export function TechCard({ children, className = '', maxTilt = 6.5 }: TechCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [activeTilt, setActiveTilt] = useState(false);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const springOpts = { stiffness: 220, damping: 22, mass: 0.55 };
  const rotateX = useSpring(useTransform(py, [0, 1], [maxTilt, -maxTilt]), springOpts);
  const rotateY = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), springOpts);

  const glareX = useTransform(px, (v) => `${v * 100}%`);
  const glareY = useTransform(py, (v) => `${v * 100}%`);
  const glareBackground = useMotionTemplate`radial-gradient(280px circle at ${glareX} ${glareY}, rgba(255, 183, 3, 0.14), rgba(248, 249, 250, 0.08) 40%, transparent 72%)`;

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') {
      setActiveTilt(true);
      playRandomHoverNote();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const handlePointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
    setActiveTilt(false);
  };

  return (
    <motion.div
      ref={ref}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileHover={{ y: -6 }}
      style={
        activeTilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 900,
            }
          : undefined
      }
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={`tech-card group relative overflow-hidden rounded-2xl border border-slate-300/15 transition-colors duration-300 hover:border-[#FFB703]/55 active:border-[#FFB703]/55 ${className}`}
    >
      {/* Interactive pointer-tracking moonlight/amber glare */}
      <motion.div
        aria-hidden="true"
        style={{ background: glareBackground }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Top lunar horizon glint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F8F9FA]/30 to-transparent opacity-40 group-hover:via-[#FFB703]/70 group-hover:opacity-100 transition-all duration-300"
      />

      {/* Animated light-sweep sheen on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F8F9FA]/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />

      {/* High-tech corner brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-[#FFB703]/0 transition-all duration-300 group-hover:border-[#FFB703]/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-[#FFB703]/0 transition-all duration-300 group-hover:border-[#FFB703]/80"
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * 0.24;
    const y = (e.clientY - (top + height / 2)) * 0.24;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const handleClick = () => {
    playEtherealChime(783.99, 0.26, 0.035);
    if (onClick) onClick();
  };

  const baseStyles =
    variant === 'primary'
      ? 'bg-[#F8F9FA] text-[#050A14] hover:bg-white hover:shadow-[0_0_24px_rgba(255,183,3,0.34)]'
      : 'bg-[#0D1B2A]/88 border border-slate-300/15 text-[#F8F9FA] hover:border-[#FFB703]/55 hover:bg-[#13263B]/95';

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, mass: 0.5 }}
      className={`inline-flex min-h-[48px] sm:min-h-0 w-full sm:w-auto items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB703] ${baseStyles} ${className}`}
    >
      {children}
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} onClick={() => playEtherealChime(783.99, 0.26, 0.035)} className="inline-block w-full sm:w-auto focus:outline-none">
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={handleClick} className="inline-block w-full sm:w-auto focus:outline-none">
      {content}
    </button>
  );
}
