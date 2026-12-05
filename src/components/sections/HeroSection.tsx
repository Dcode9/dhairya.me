const ecosystemLinks = [
  { id: 'films', name: 'D’Films', role: 'Short films and visual narratives' },
  { id: 'ai', name: 'D’AI', role: 'Generative video and voice tooling' },
  { id: 'games', name: 'D’Games', role: 'Interactive iOS and web prototypes' },
  { id: 'webboard', name: 'WebBoard', role: 'Browser whiteboard and canvas' },
];

export function HeroSection() {
  return (
    <section id="hero" className="hero-stage">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] gap-12 items-center">
          <div className="space-y-7 min-w-0">
            <h1
              className="type-display hero-enter-1"
              style={{
                fontSize: 'clamp(3.25rem, 8vw, 6.25rem)',
                color: 'var(--ink-primary)',
              }}
            >
              Dhairya Shah
            </h1>

            <p className="type-body text-lg sm:text-xl hero-enter-2">
              Founder of D’Verse in Pune, building films, AI tools, games, and
              WebBoard.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 hero-enter-3">
              <a href="#films" className="btn-primary">
                <span>View D’Verse work</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

              <a
                href="https://d-verse.in"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <span>Open d-verse.in</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 11L11 5M6.5 5H11V9.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-8 mt-4"
              style={{ borderTop: '1px solid var(--border-hairline)' }}
            >
              {ecosystemLinks.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="group flex flex-col justify-center min-h-[44px] py-1"
                >
                  <span
                    className="text-sm font-semibold"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {item.name}
                  </span>
                  <span className="text-sm" style={{ color: 'var(--ink-muted)' }}>
                    {item.role}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="hidden lg:block min-h-[360px]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
