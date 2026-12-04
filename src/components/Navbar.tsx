import React, { useState, useEffect, useRef } from 'react';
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

function MagneticNavLink({
  href,
  label,
  isActive,
}: {
  href: string;
  label: string;
  isActive: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setOffset({
      x: (e.clientX - (rect.left + rect.width / 2)) * 0.22,
      y: (e.clientY - (rect.top + rect.height / 2)) * 0.22,
    });
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      onClick={() => playEtherealChime(659.25, 0.2, 0.025)}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 280, damping: 20, mass: 0.4 }}
      className={`relative px-3.5 py-1.5 text-sm transition-colors rounded-full focus:outline-none focus-visible:text-[#F8F9FA] ${
        isActive ? 'text-[#F8F9FA]' : 'text-[#B0C4DE] hover:text-[#FFB703]'
      }`}
    >
      {isActive && (
        <motion.span
          layoutId="active-nav-pill"
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="absolute inset-0 -z-10 rounded-full border border-[#FFB703]/40 bg-[#FFB703]/10"
        />
      )}
      {label}
    </motion.a>
  );
}

export function Navbar({ introDone }: { introDone: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });

    const sections = navLinks
      .map((l) => document.getElementById(l.id))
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
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0D1B2A]/92 border-b border-slate-300/15 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#hero"
          className="group flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-[#F8F9FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB703] rounded-full"
        >
          <div className="relative h-11 w-11 sm:h-12 sm:w-12 shrink-0">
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
          <span>
            MK<span className="text-[#FFB703]">.</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1.5">
          {navLinks.map((link) => (
            <MagneticNavLink
              key={link.href}
              href={link.href}
              label={link.label}
              isActive={activeId === link.id}
            />
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <SoundToggle />
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300/15 bg-[#0D1B2A]/90 text-[#F8F9FA] active:scale-95 hover:border-[#FFB703]/45 transition-transform"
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
            transition={{ duration: 0.25 }}
            aria-label="Mobile Navigation"
            className="md:hidden overflow-hidden border-b border-slate-300/15 bg-[#0D1B2A]/95"
          >
            <div className="flex flex-col px-4 py-4 space-y-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center px-4 rounded-xl text-base transition-colors ${
                    activeId === link.id
                      ? 'bg-[#FFB703]/15 text-[#FFB703] border border-[#FFB703]/30'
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
