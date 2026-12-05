import { GamepadIcon, CompassIcon, LayersIcon, StarIcon } from '../Icons';

const games = [
  {
    title: 'Velocity Rush',
    platform: 'iOS',
    genre: 'Racing & Action',
    description:
      'High-speed mobile racing with procedurally generated tracks, real-time multiplayer, and responsive touch physics.',
    stats: { downloads: '500K+', rating: '4.8', players: '12K' },
    Icon: GamepadIcon,
  },
  {
    title: 'Phantom Realms',
    platform: 'iOS',
    genre: 'RPG & Adventure',
    description:
      'A mobile RPG set in a fractured multiverse. Explore procedurally generated dungeons with adaptive AI enemies.',
    stats: { downloads: '250K+', rating: '4.9', players: '8K' },
    Icon: CompassIcon,
  },
  {
    title: 'Pixel Architect',
    platform: 'iOS / iPadOS',
    genre: 'Puzzle & Creative',
    description:
      'Build, design, and solve architectural puzzles in a minimalist 3D environment with tactile haptic feedback.',
    stats: { downloads: '100K+', rating: '4.7', players: '5K' },
    Icon: LayersIcon,
  },
];

export function DGamesSection() {
  return (
    <section id="games" className="section-container py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="mb-14 max-w-xl">
          <p className="text-sm font-medium text-[#7cc0ff] mb-3 inline-flex items-center gap-2">
            <GamepadIcon className="w-4 h-4" />
            <span>Mobile gaming</span>
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold font-space tracking-[-0.03em] text-white">
            D'<span className="text-editorial">Games</span>
          </h2>
          <p className="text-[#9ea5b4] mt-4 leading-relaxed">
            Interactive mobile gaming experiences crafted for iOS — balancing frame-rate
            performance with tactile visual design.
          </p>
        </div>

        <div className="space-y-6">
          {games.map((game) => {
            const GameGlyph = game.Icon;
            return (
              <article
                key={game.title}
                className="glass-card glass-card-interactive rounded-3xl p-2"
              >
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-2">
                  {/* Concentric inner visual frame */}
                  <div className="media-frame lg:col-span-2 min-h-[210px] rounded-2xl bg-gradient-to-br from-[#7cc0ff]/[0.08] to-white/[0.02] flex items-center justify-center relative overflow-hidden p-6">
                    <div className="w-20 h-20 rounded-2xl bg-[#07080c]/70 border border-white/12 text-[#7cc0ff] flex items-center justify-center">
                      <GameGlyph className="w-9 h-9" />
                    </div>
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#07080c]/75 backdrop-blur-sm border border-white/10 text-xs font-medium text-white/85">
                      {game.platform}
                    </span>
                  </div>

                  {/* Game details */}
                  <div className="lg:col-span-3 p-5 sm:p-7 flex flex-col justify-center min-w-0">
                    <p className="text-xs font-medium text-[#7cc0ff] mb-1.5">
                      {game.genre}
                    </p>
                    <h3 className="text-2xl lg:text-3xl font-bold font-space text-white mb-3">
                      {game.title}
                    </h3>
                    <p className="text-sm text-[#9ea5b4] leading-relaxed mb-6 max-w-lg">
                      {game.description}
                    </p>

                    <dl className="grid grid-cols-3 gap-4 pt-5 border-t border-white/[0.08]">
                      <div className="min-w-0">
                        <dt className="text-xs text-[#9ea5b4]">Downloads</dt>
                        <dd className="text-lg font-bold text-white font-space tabular-nums mt-0.5">
                          {game.stats.downloads}
                        </dd>
                      </div>
                      <div className="min-w-0">
                        <dt className="text-xs text-[#9ea5b4]">Rating</dt>
                        <dd className="text-lg font-bold text-white font-space tabular-nums mt-0.5 inline-flex items-center gap-1.5">
                          <StarIcon className="w-4 h-4 text-[#7cc0ff]" />
                          <span>{game.stats.rating}</span>
                        </dd>
                      </div>
                      <div className="min-w-0">
                        <dt className="text-xs text-[#9ea5b4]">Active players</dt>
                        <dd className="text-lg font-bold text-white font-space tabular-nums mt-0.5">
                          {game.stats.players}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
