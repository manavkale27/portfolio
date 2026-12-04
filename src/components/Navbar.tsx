import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { LighthouseBeacon } from './LighthouseBeacon';
import { SoundToggle, playEtherealChime } from './SoundController';

const navLinks = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Achievements', href: '#achievements', id: 'achievements' },
  { label: 'Interests', href: '#interests', id: 'interests' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

const GLASS_SPRING = { type: 'spring', stiffness: 280, damping: 26, mass: 0.65 } as const;

export function Navbar({ introDone }: { introDone: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const wasDockActiveRef = useRef(false);
  const [dockPill, setDockPill] = useState({ left: 0, width: 0, animateSlide: false });

  useEffect(() => {
    const observedIds = ['hero', ...navLinks.map((l) => l.id)];
    const sections = observedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      observer.disconnect();
    };
  }, []);

  const dockTargetId =
    hoveredId && hoveredId !== 'hero'
      ? hoveredId
      : hoveredId !== 'hero' && activeId !== 'hero'
        ? activeId
        : null;

  useEffect(() => {
    if (!dockTargetId) {
      wasDockActiveRef.current = false;
      return;
    }

    const syncPill = () => {
      const el = itemRefs.current[dockTargetId];
      if (!el) return;
      const shouldSlide = wasDockActiveRef.current;
      wasDockActiveRef.current = true;
      setDockPill({
        left: el.offsetLeft,
        width: el.offsetWidth,
        animateSlide: shouldSlide,
      });
    };

    syncPill();
    window.addEventListener('resize', syncPill, { passive: true });
    return () => window.removeEventListener('resize', syncPill);
  }, [dockTargetId]);

  const heroBubbleActive = hoveredId === 'hero' || (!hoveredId && activeId === 'hero');

  return (
    <header className="pointer-events-none fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-2.5 sm:pt-3.5">
      <div
        onMouseLeave={() => setHoveredId(null)}
        className={`nav-glossy relative mx-auto flex max-w-6xl items-center justify-between overflow-hidden rounded-2xl px-3.5 sm:px-5 py-2 transition-opacity duration-500 ${
          introDone ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {/* Subtle lower smoked glass shade gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/15 to-transparent"
        />

        <a
          href="#hero"
          onMouseEnter={() => setHoveredId('hero')}
          onMouseLeave={() => setHoveredId(null)}
          className="group relative z-10 flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3 font-display text-lg font-semibold tracking-tight text-[#F8F9FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB703]"
        >
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{
              opacity: heroBubbleActive ? 1 : 0,
              scale: heroBubbleActive ? 1 : 0.92,
            }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="liquid-glass-bubble pointer-events-none absolute inset-0 z-0 rounded-full"
          />
          <div className="relative z-10 h-9 w-9 sm:h-10 sm:w-10 shrink-0">
            {introDone && (
              <motion.div
                layoutId="brand-lighthouse-logo"
                transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full"
              >
                <LighthouseBeacon
                  variant="nav"
                  className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                />
              </motion.div>
            )}
          </div>
          <span className="relative z-10">
            MK<span className="text-[#FFB703]">.</span>
          </span>
        </a>

        <nav
          aria-label="Primary"
          onMouseLeave={() => setHoveredId(null)}
          className="nav-glossy-dock relative z-10 hidden md:flex items-center gap-1 rounded-full px-1.5 py-1"
        >
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{
              x: dockPill.left,
              width: dockPill.width,
              opacity: dockTargetId ? 1 : 0,
              scale: dockTargetId ? 1 : 0.94,
            }}
            transition={{
              x: dockPill.animateSlide ? GLASS_SPRING : { duration: 0 },
              width: dockPill.animateSlide ? GLASS_SPRING : { duration: 0 },
              opacity: { duration: 0.22, ease: 'easeOut' },
              scale: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
            }}
            style={{ left: 0, willChange: 'transform, width' }}
            className="liquid-glass-bubble pointer-events-none absolute inset-y-1 z-0 rounded-full"
          />
          {navLinks.map((link) => {
            const isActive = dockTargetId === link.id || activeId === link.id;
            return (
              <a
                key={link.href}
                ref={(el) => {
                  itemRefs.current[link.id] = el;
                }}
                href={link.href}
                onMouseEnter={() => setHoveredId(link.id)}
                onClick={() => playEtherealChime(659.25, 0.2, 0.025)}
                className={`relative z-10 px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors duration-200 focus:outline-none focus-visible:text-[#F8F9FA] ${
                  isActive ? 'text-[#F8F9FA]' : 'text-[#B0C4DE] hover:text-[#F8F9FA]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

          <div className="relative z-10 flex items-center gap-2.5">
            <SoundToggle />
            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl bg-black/30 text-[#F8F9FA] shadow-[inset_0_-4px_10px_rgba(0,0,0,0.45),0_4px_12px_rgba(0,0,0,0.3)] active:scale-95 hover:text-[#FFB703] transition-all"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile Navigation"
            className="pointer-events-auto nav-glossy md:hidden mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl"
          >
            <div className="flex flex-col px-4 py-4 space-y-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`relative flex min-h-[44px] items-center px-4 rounded-xl text-base transition-colors ${
                    activeId === link.id
                      ? 'liquid-glass-bubble text-[#F8F9FA] font-medium'
                      : 'text-[#B0C4DE] hover:text-[#FFB703] active:bg-white/5'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
