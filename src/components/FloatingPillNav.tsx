import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useMediaQuery } from '@/lib/hooks/useMediaQuery';

export interface NavItem {
  href: string;
  label: string;
}

const NAVIGATION_ITEMS: NavItem[] = [
  { href: '#home', label: 'Home' },
  { href: '#toolkit', label: 'Toolkit' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

interface FloatingPillNavProps {
  className?: string;
}

export function FloatingPillNav({ className }: FloatingPillNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)', { initialValue: false });

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setActiveSection(href.replace('#', ''));
    setIsOpen(false);
    const el = document.getElementById(href.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <nav
      className={cn(
        'fixed top-6 left-0 right-0 z-50 flex justify-center',
        className
      )}
      aria-label="Main navigation"
    >
      <div className="relative">
        {/* Pill */}
        <div className="relative inline-flex items-center rounded-full border border-editorial-border bg-editorial-surface1 px-2 h-12 gap-1">
          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            <AnimatePresence mode="popLayout">
              {NAVIGATION_ITEMS.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    onMouseEnter={() => setActiveSection(item.href.replace('#', ''))}
                    onMouseLeave={() => setActiveSection(activeSection)}
                    className={cn(
                      'relative inline-flex items-center px-4 py-2 rounded-full text-sm font-medium',
                      'cursor-pointer focus-visible:outline-none',
                      isActive
                        ? 'bg-editorial-ink text-white'
                        : 'text-editorial-ink hover:bg-editorial-surface1 hover:text-editorial-inkLight'
                    )}
                  >
                    {item.label}
                  </a>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((o) => !o)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className={cn(
              'md:hidden w-10 h-10 flex items-center justify-center rounded-full',
              'bg-editorial-surface1 text-editorial-ink',
              'border border-editorial-border',
              'hover:bg-editorial-surface1 hover:text-editorial-inkLight cursor-pointer',
              'focus-visible:ring focus-visible:ring-editorial-ring focus-visible:ring-offset-[2px]'
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
                  className="relative w-5 h-5"
                >
                  <X className="absolute inset-0 w-5 h-5" strokeWidth={1.5} />
                </motion.div>
              ) : (
                <motion.div
                  key="open"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
                  className="relative w-5 h-5"
                >
                  <Menu className="absolute inset-0 w-5 h-5" strokeWidth={1.5} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: -6 }}
              animate={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? {} : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
              className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-full max-w-[calc(100vw-32px)]"
            >
              <div
                role="menu"
                aria-orientation="vertical"
                className="bg-editorial-surface1 rounded-xl border border-editorial-border overflow-hidden shadow-sm"
              >
                <AnimatePresence mode="popLayout">
                  {NAVIGATION_ITEMS.map((item) => {
                    const isActive = activeSection === item.href.replace('#', '');
                    return (
                      <motion.a
                        key={item.href}
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        role="menuitem"
                        aria-current={isActive ? 'page' : undefined}
                        initial={prefersReducedMotion ? {} : { opacity: 0, x: -6 }}
                        animate={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                        exit={prefersReducedMotion ? {} : { opacity: 0, x: -6 }}
                        transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
                        className={cn(
                          'block px-5 py-3 text-sm font-medium',
                          'hover:bg-editorial-surface1 hover:text-editorial-inkLight cursor-pointer',
                          isActive && 'font-medium bg-editorial-ink text-white',
                          !isActive && 'text-editorial-ink'
                        )}
                      >
                        {item.label}
                      </motion.a>
                    );
                  })}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}