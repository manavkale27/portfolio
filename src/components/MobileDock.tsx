import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Code2, GraduationCap, Home, Mail, User } from 'lucide-react';

const dockItems = [
  { id: 'hero', href: '#hero', label: 'Home', icon: Home },
  { id: 'about', href: '#about', label: 'About', icon: User },
  { id: 'education', href: '#education', label: 'Education', icon: GraduationCap },
  { id: 'skills', href: '#skills', label: 'Skills', icon: Code2 },
  { id: 'achievements', href: '#achievements', label: 'Awards', icon: Award },
  { id: 'contact', href: '#contact', label: 'Contact', icon: Mail },
];

export function MobileDock() {
  const [activeId, setActiveId] = useState('hero');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 140);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const sections = dockItems
      .map((item) => document.getElementById(item.id))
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

  const triggerHaptic = () => {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(10);
    }
  };

  const activeIndex = Math.max(
    0,
    dockItems.findIndex((item) => item.id === activeId)
  );

  return (
    <nav
      aria-label="Mobile quick navigation dock"
      className={`md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
    >
      <div className="nav-glossy relative flex items-center gap-1 rounded-full px-2 py-1.5">
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ x: activeIndex * 44 }}
          transition={{ type: 'spring', stiffness: 280, damping: 26, mass: 0.65 }}
          style={{ willChange: 'transform' }}
          className="liquid-glass-bubble pointer-events-none absolute left-2 top-1.5 z-0 h-10 w-10 rounded-full"
        />
        {dockItems.map((item) => {
          const Icon = item.icon;
          const active = activeId === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              aria-label={item.label}
              onClick={triggerHaptic}
              className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200 active:scale-90 ${
                active ? 'text-[#FFB703]' : 'text-[#B0C4DE] hover:text-[#F8F9FA]'
              }`}
            >
              <Icon className="h-4 w-4" />
            </a>
          );
        })}
      </div>
    </nav>
  );
}
