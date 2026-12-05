import { useState, useEffect } from 'react';
import {
  FilmIcon,
  SparkCpuIcon,
  GamepadIcon,
  BoardIcon,
  CompassIcon,
  MenuIcon,
  CloseIcon,
} from './Icons';

const navItems = [
  { id: 'hero', label: "D'Verse", Icon: CompassIcon },
  { id: 'films', label: "D'Films", Icon: FilmIcon },
  { id: 'ai', label: "D'AI", Icon: SparkCpuIcon },
  { id: 'games', label: "D'Games", Icon: GamepadIcon },
  { id: 'webboard', label: 'WebBoard', Icon: BoardIcon },
  { id: 'quest', label: "D'Quest", Icon: CompassIcon },
];

export function Navigation() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      setScrolled(window.scrollY > 40);
      const mid = window.innerHeight * 0.45;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.getBoundingClientRect().top <= mid) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        updateActive();
      });
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color] duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#07080c]/85 backdrop-blur-xl border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-5 sm:px-6 py-3 flex items-center justify-between gap-4"
      >
        <button
          type="button"
          onClick={() => scrollTo('hero')}
          className="btn-press min-h-[44px] flex items-center gap-2 text-left rounded-full px-2 -ml-2"
          aria-label="Scroll to top, D'Verse home"
        >
          <span className="text-2xl font-bold text-editorial font-space tracking-tight">
            D'
          </span>
          <span className="text-sm font-semibold text-white/80 tracking-tight">
            Verse
          </span>
        </button>

        <div className="hidden md:flex items-center gap-1">
          {navItems.slice(1).map(({ id, label, Icon }) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => scrollTo(id)}
                aria-current={isActive ? 'location' : undefined}
                className={`btn-press min-h-[44px] px-4 py-2 rounded-full text-sm font-medium inline-flex items-center gap-2 border ${
                  isActive
                    ? 'bg-white/10 text-white border-white/15'
                    : 'text-[#9ea5b4] border-transparent [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:bg-white/[0.06]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollTo('quest')}
            className="btn-press min-h-[44px] px-5 py-2.5 rounded-full text-sm font-semibold bg-[#7cc0ff] text-[#04121f] [@media(hover:hover)]:hover:bg-[#5aa9f7]"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden btn-press w-11 h-11 rounded-full border border-white/15 bg-white/[0.06] text-white inline-flex items-center justify-center"
          >
            {mobileOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-white/10 bg-[#07080c]/95 backdrop-blur-xl px-5 py-4 overscroll-contain"
        >
          <div className="flex flex-col gap-1.5">
            {navItems.slice(1).map(({ id, label, Icon }) => {
              const isActive = activeSection === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollTo(id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`btn-press min-h-[44px] px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-3 text-left border ${
                    isActive
                      ? 'bg-white/10 text-white border-white/15'
                      : 'text-[#9ea5b4] border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
