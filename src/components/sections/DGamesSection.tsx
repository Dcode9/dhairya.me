interface GameItem {
  index: string;
  title: string;
  platform: string;
  genre: string;
  description: string;
  focus: string;
}

const games: GameItem[] = [
  {
    index: '01',
    title: 'Velocity Rush',
    platform: 'iOS',
    genre: 'Racing / Action',
    description:
      'Arcade mobile racing built around procedurally generated tracks, responsive touch steering, and live multiplayer sessions.',
    focus: 'Procedural track generation and 60fps mobile rendering',
  },
  {
    index: '02',
    title: 'Phantom Realms',
    platform: 'iOS',
    genre: 'RPG / Adventure',
    description:
      'A dungeon-crawling RPG with procedurally assembled rooms and enemy behavior that adapts to player movement patterns.',
    focus: 'Adaptive encounter logic and multi-room world state',
  },
  {
    index: '03',
    title: 'Pixel Architect',
    platform: 'iOS / iPadOS',
    genre: 'Puzzle / Creative',
    description:
      'Spatial architectural puzzles in a restrained 3D workspace paired with tactile haptic feedback on mobile hardware.',
    focus: 'Minimal 3D construction mechanics and haptic cues',
  },
];

export function DGamesSection() {
  return (
    <section id="games" className="site-section">
      <div className="site-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <h2 className="type-section">D’Games</h2>
            <p className="type-body">
              Interactive game concepts and prototypes designed for mobile and
              browser play, focusing on responsive physics and procedural levels.
            </p>
          </div>
          <a
            href="https://games.d-verse.in"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary self-start md:self-auto"
          >
            <span>Open games.d-verse.in</span>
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
          className="divide-y"
          style={{
            borderTop: '1px solid var(--border-hairline)',
            borderBottom: '1px solid var(--border-hairline)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          {games.map((game) => (
            <article
              key={game.title}
              className="grid grid-cols-1 md:grid-cols-[minmax(0,0.45fr)_minmax(0,1.2fr)_minmax(0,0.65fr)] gap-6 py-8 items-start"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="space-y-1.5">
                <h3 className="type-heading text-xl">{game.title}</h3>
                <p className="type-label">{game.genre}</p>
              </div>

              <p className="type-body text-sm sm:text-base">
                {game.description}
              </p>

              <div className="space-y-2 md:text-right">
                <div>
                  <span className="tag-chip">{game.platform}</span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {game.focus}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
