import { useRef } from 'react';
import {
  FilmIcon,
  BookIcon,
  EyeIcon,
  VideoIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from '../Icons';

const films = [
  {
    title: 'Project Kintsugi',
    subtitle: '1B Followers Entry',
    description:
      'A cinematic exploration of digital culture, reaching over 1 billion followers through the art of golden repair — finding beauty in imperfection.',
    tags: ['Documentary', 'Viral', 'Cultural'],
    year: '2024',
    Icon: EyeIcon,
  },
  {
    title: 'The Beggar',
    subtitle: 'Animated Short Film',
    description:
      'An animated short exploring themes of perception, empathy, and the invisible threads that connect humanity.',
    tags: ['Animation', '3D', 'Short Film'],
    year: '2024',
    Icon: FilmIcon,
  },
  {
    title: 'Academic Adaptations',
    subtitle: 'Educational Cinema',
    description:
      'Transforming complex academic concepts into visually engaging cinematic pieces that educate and inspire.',
    tags: ['Educational', 'Adaptation', 'Cinema'],
    year: '2023',
    Icon: BookIcon,
  },
  {
    title: 'Unseen Narratives',
    subtitle: 'Experimental Series',
    description:
      'Pushing the boundaries of storytelling through experimental film techniques and non-linear narrative structures.',
    tags: ['Experimental', 'Series', 'Avant-garde'],
    year: '2023',
    Icon: VideoIcon,
  },
];

export function DFilmsSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const amount = direction === 'left' ? -400 : 400;
    scrollContainerRef.current.scrollBy({
      left: amount,
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  return (
    <section id="films" className="section-container py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 mb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#7cc0ff] mb-3 inline-flex items-center gap-2">
              <FilmIcon className="w-4 h-4" />
              <span>Cinema and films</span>
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold font-space tracking-[-0.03em] text-white">
              D'<span className="text-editorial">Films</span>
            </h2>
            <p className="text-[#9ea5b4] mt-4 max-w-xl leading-relaxed">
              Where stories become immersive experiences — from billion-follower campaigns
              to 3D animated shorts.
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              aria-label="Scroll films left"
              onClick={() => scroll('left')}
              className="btn-press w-11 h-11 rounded-full glass-card flex items-center justify-center text-white/70 [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:border-white/25"
            >
              <ChevronLeftIcon className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Scroll films right"
              onClick={() => scroll('right')}
              className="btn-press w-11 h-11 rounded-full glass-card flex items-center justify-center text-white/70 [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:border-white/25"
            >
              <ChevronRightIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        className="horizontal-scroll px-5 sm:px-6 lg:px-[max(1.5rem,calc((100%-80rem)/2+1.5rem))]"
      >
        {films.map((film) => {
          const FilmGlyph = film.Icon;
          return (
            <article
              key={film.title}
              className="glass-card glass-card-interactive rounded-3xl p-2 w-[310px] sm:w-[390px] flex flex-col"
            >
              {/* Concentric inner media frame: outer 24px - 8px padding = 16px */}
              <div className="media-frame h-48 rounded-2xl bg-gradient-to-br from-white/[0.06] to-white/[0.015] flex items-center justify-center relative overflow-hidden">
                <div className="w-16 h-16 rounded-2xl bg-[#7cc0ff]/10 border border-[#7cc0ff]/25 text-[#7cc0ff] flex items-center justify-center">
                  <FilmGlyph className="w-8 h-8" />
                </div>
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#07080c]/75 backdrop-blur-sm border border-white/10 text-xs text-white/85 font-mono tabular-nums">
                  {film.year}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col gap-3 min-w-0">
                <div>
                  <h3 className="text-xl font-bold font-space text-white">
                    {film.title}
                  </h3>
                  <p className="text-sm text-[#7cc0ff] mt-0.5">{film.subtitle}</p>
                </div>
                <p className="text-sm text-[#9ea5b4] leading-relaxed flex-1">
                  {film.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {film.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.04] border border-white/10 text-white/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
