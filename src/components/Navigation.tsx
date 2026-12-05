import { useEffect, useRef, useState } from 'react';

interface NavigationProps {
  motionPaused: boolean;
  onToggleMotion: () => void;
}

const navItems = [
  { id: 'films', label: 'D’Films' },
  { id: 'ai', label: 'D’AI' },
  { id: 'games', label: 'D’Games' },
  { id: 'webboard', label: 'WebBoard' },
  { id: 'quest', label: 'D’Quest' },
];

export function Navigation({ motionPaused, onToggleMotion }: NavigationProps) {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const railFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (railFillRef.current) {
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const ratio = Math.min(1, Math.max(0, y / maxScroll));
        railFillRef.current.style.transform = `scaleX(${ratio})`;
      }

      const ids = ['hero', ...navItems.map((item) => item.id)];
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) {
          setActiveSection(ids[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header
        className={`site-header ${scrolled || menuOpen ? 'site-header-scrolled' : ''}`}
      >
        <div className="site-container flex items-center justify-between gap-4">
          <a
            href="#hero"
            onClick={handleLinkClick}
            className="inline-flex items-center gap-2.5 min-h-[44px] pr-2"
          >
            <span
              className="type-display text-2xl leading-none"
              style={{ color: 'var(--accent)' }}
            >
              D’
            </span>
            <span
              className="text-sm font-semibold"
              style={{ color: 'var(--ink-primary)' }}
            >
              Dhairya Shah
            </span>
          </a>

          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className="nav-link inline-flex items-center min-h-[44px] px-3.5 rounded-lg text-sm font-medium"
                  style={{
                    color: isActive ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                    backgroundColor: isActive ? 'var(--bg-surface)' : 'transparent',
                    border: isActive
                      ? '1px solid var(--border-strong)'
                      : '1px solid transparent',
                    transition:
                      'color var(--dur-fast) var(--ease-out), background-color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out)',
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleMotion}
              aria-pressed={motionPaused}
              aria-label={motionPaused ? 'Resume 3D background motion' : 'Pause 3D background motion'}
              className="btn-ghost text-xs sm:text-sm"
              style={{
                borderColor: 'var(--border-hairline)',
              }}
            >
              {motionPaused ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 3.25L12.5 8L5 12.75V3.25Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5.5 3.5V12.5M10.5 3.5V12.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              )}
              <span className="hidden sm:inline">
                {motionPaused ? 'Play 3D' : 'Pause 3D'}
              </span>
            </button>

            <a href="#quest" className="btn-primary hidden md:inline-flex">
              Contact
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="btn-ghost md:hidden"
              style={{
                borderColor: 'var(--border-hairline)',
              }}
            >
              {menuOpen ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 5L15 15M15 5L5 15"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 6H16.5M3.5 10H16.5M3.5 14H16.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="scroll-rail" aria-hidden="true">
        <div ref={railFillRef} className="scroll-rail-fill" />
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="mobile-drawer md:hidden"
        >
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleLinkClick}
                  aria-current={isActive ? 'location' : undefined}
                  className="flex items-center justify-between min-h-[48px] px-4 rounded-lg text-base font-medium"
                  style={{
                    color: isActive ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                    backgroundColor: isActive ? 'var(--bg-surface)' : 'transparent',
                    border: isActive
                      ? '1px solid var(--border-strong)'
                      : '1px solid var(--border-hairline)',
                  }}
                >
                  <span>{item.label}</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 3.5L10.5 8L6 12.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              );
            })}

            <a
              href="#quest"
              onClick={handleLinkClick}
              className="btn-primary mt-4 w-full"
            >
              Contact Dhairya
            </a>
          </div>
        </nav>
      )}
    </>
  );
}
