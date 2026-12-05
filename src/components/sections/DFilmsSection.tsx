import { useState } from 'react';

interface FilmItem {
  id: string;
  title: string;
  format: string;
  year: string;
  summary: string;
  notes: string;
  tags: string[];
  motif: 'kintsugi' | 'beggar' | 'academic' | 'unseen';
}

const films: FilmItem[] = [
  {
    id: 'kintsugi',
    title: 'Project Kintsugi',
    format: 'Short documentary',
    year: '2024',
    summary:
      'A visual study of digital culture framed around Kintsugi, the Japanese craft of repairing broken pottery with gold lacquer.',
    notes:
      'Built around high-contrast lighting, measured pacing, and fracture geometry to explore beauty in visible repair.',
    tags: ['Documentary', 'Cultural', 'Short film'],
    motif: 'kintsugi',
  },
  {
    id: 'beggar',
    title: 'The Beggar',
    format: 'Animated short film',
    year: '2024',
    summary:
      'A 3D animated short examining perception, empathy, and the quiet encounters people overlook in daily city life.',
    notes:
      'Directed with restrained camera blocking and character-led framing rather than dialogue-heavy exposition.',
    tags: ['Animation', '3D', 'Short film'],
    motif: 'beggar',
  },
  {
    id: 'academic',
    title: 'Academic Adaptations',
    format: 'Educational cinema',
    year: '2023',
    summary:
      'Visual adaptations that translate dense classroom topics into clear, structured short films for students.',
    notes:
      'Focuses on visual diagrams, pacing, and concrete analogies so technical ideas hold up on a first watch.',
    tags: ['Educational', 'Adaptation', 'Cinema'],
    motif: 'academic',
  },
  {
    id: 'unseen',
    title: 'Unseen Narratives',
    format: 'Experimental series',
    year: '2023',
    summary:
      'An ongoing series testing non-linear editing, sound-first cuts, and unconventional framing across short visual studies.',
    notes:
      'Each study isolates one filmmaking variable, from lens movement to color contrast and rhythm, to test new story structures.',
    tags: ['Experimental', 'Series', 'Editing'],
    motif: 'unseen',
  },
];

function FilmPlate({ motif, title }: { motif: FilmItem['motif']; title: string }) {
  return (
    <svg
      role="img"
      aria-label={`Visual frame study for ${title}`}
      viewBox="0 0 640 320"
      className="w-full h-auto block"
      style={{
        backgroundColor: 'var(--bg-subtle)',
        borderRadius: 'var(--radius-sm)',
        border: '1px solid var(--border-hairline)',
      }}
    >
      <title>{title}</title>
      <line x1="24" y1="24" x2="616" y2="24" stroke="var(--border-hairline)" strokeWidth="1" />
      <line x1="24" y1="296" x2="616" y2="296" stroke="var(--border-hairline)" strokeWidth="1" />

      {motif === 'kintsugi' && (
        <g fill="none">
          <circle cx="320" cy="160" r="92" stroke="var(--border-strong)" strokeWidth="1.5" />
          <path
            d="M255 96 L308 148 L292 186 L346 218 L372 246"
            stroke="var(--accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M308 148 L368 124 L402 134"
            stroke="var(--accent)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {motif === 'beggar' && (
        <g fill="none">
          <rect x="180" y="72" width="280" height="176" rx="4" stroke="var(--border-strong)" strokeWidth="1.5" />
          <circle cx="272" cy="160" r="44" stroke="var(--ink-secondary)" strokeWidth="1.5" />
          <circle cx="368" cy="160" r="44" stroke="var(--accent)" strokeWidth="1.75" />
          <line x1="316" y1="160" x2="324" y2="160" stroke="var(--accent)" strokeWidth="2" />
        </g>
      )}

      {motif === 'academic' && (
        <g fill="none">
          <rect x="144" y="88" width="112" height="144" rx="4" stroke="var(--border-strong)" strokeWidth="1.5" />
          <rect x="264" y="88" width="112" height="144" rx="4" stroke="var(--accent)" strokeWidth="1.75" />
          <rect x="384" y="88" width="112" height="144" rx="4" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="168" y1="132" x2="232" y2="132" stroke="var(--ink-muted)" strokeWidth="1.5" />
          <line x1="288" y1="160" x2="352" y2="160" stroke="var(--accent)" strokeWidth="1.5" />
          <line x1="408" y1="188" x2="472" y2="188" stroke="var(--ink-muted)" strokeWidth="1.5" />
        </g>
      )}

      {motif === 'unseen' && (
        <g fill="none">
          <path
            d="M112 220 L216 112 L316 196 L424 96 L528 168"
            stroke="var(--ink-secondary)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="216" cy="112" r="5" fill="var(--accent)" />
          <circle cx="316" cy="196" r="5" fill="var(--ink-primary)" />
          <circle cx="424" cy="96" r="5" fill="var(--accent)" />
        </g>
      )}
    </svg>
  );
}

export function DFilmsSection() {
  const [selectedId, setSelectedId] = useState<string>(films[0].id);
  const activeFilm = films.find((f) => f.id === selectedId) ?? films[0];

  return (
    <section id="films" className="site-section">
      <div className="site-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <h2 className="type-section">D’Films</h2>
            <p className="type-body">
              Short films, 3D animation, and visual studies exploring storytelling,
              repair, and clear educational framing.
            </p>
          </div>
          <span className="type-meta">04 selected works</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)] gap-8 items-start">
          <article className="surface-panel p-6 sm:p-8 space-y-6">
            <FilmPlate motif={activeFilm.motif} title={activeFilm.title} />

            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h3 className="type-heading text-2xl">{activeFilm.title}</h3>
                <p className="type-label mt-1">{activeFilm.format}</p>
              </div>
              <span className="type-meta">{activeFilm.year}</span>
            </div>

            <div className="space-y-3">
              <p className="type-body">{activeFilm.summary}</p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                {activeFilm.notes}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {activeFilm.tags.map((tag) => (
                <span key={tag} className="tag-chip">
                  {tag}
                </span>
              ))}
            </div>
          </article>

          <div
            role="list"
            aria-label="D’Films catalog"
            className="flex flex-col gap-3"
          >
            {films.map((film, index) => {
              const isSelected = film.id === activeFilm.id;
              return (
                <div key={film.id} role="listitem">
                  <button
                    type="button"
                    onClick={() => setSelectedId(film.id)}
                    aria-pressed={isSelected}
                    className="surface-panel interactive-card w-full text-left p-5 min-h-[44px] flex items-start justify-between gap-4 cursor-pointer"
                    style={{
                      borderColor: isSelected
                        ? 'var(--accent-border)'
                        : 'var(--border-hairline)',
                      backgroundColor: isSelected
                        ? 'var(--bg-surface-hover)'
                        : 'var(--bg-surface)',
                    }}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-3">
                        <span
                          className="type-meta"
                          style={{
                            color: isSelected
                              ? 'var(--accent)'
                              : 'var(--ink-muted)',
                          }}
                        >
                          0{index + 1}
                        </span>
                        <span
                          className="font-semibold text-base"
                          style={{ color: 'var(--ink-primary)' }}
                        >
                          {film.title}
                        </span>
                      </div>
                      <p className="text-sm pl-7" style={{ color: 'var(--ink-muted)' }}>
                        {film.format}
                      </p>
                    </div>
                    <span className="type-meta shrink-0 pt-0.5">{film.year}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
