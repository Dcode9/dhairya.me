export function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="hero"
      className="section-container flex items-center justify-center relative pt-24 pb-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left side — open space for the 3D volumetric D */}
        <div className="hidden lg:block" aria-hidden="true" />

        {/* Right side — editorial hero content */}
        <div className="space-y-7 min-w-0">
          <p className="text-sm font-medium text-[#7cc0ff]">
            The D'Verse digital ecosystem
          </p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-space leading-[1.02] tracking-[-0.03em] text-white">
            <span className="text-editorial">Dhairya</span>{' '}
            <span className="text-white/90">Shah</span>
          </h1>

          <p className="text-base sm:text-lg text-[#9ea5b4] max-w-lg leading-relaxed">
            A young creator building ecosystems where cinema, AI, gaming, and collaborative
            tools converge into one unified creative universe.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => scrollTo('films')}
              className="btn-press min-h-[48px] px-7 py-3 rounded-full bg-[#7cc0ff] text-[#04121f] font-semibold text-sm [@media(hover:hover)]:hover:bg-[#5aa9f7]"
            >
              Explore D'Verse
            </button>
            <button
              type="button"
              onClick={() => scrollTo('quest')}
              className="btn-press min-h-[48px] px-7 py-3 rounded-full bg-white/[0.06] border border-white/15 text-white font-semibold text-sm [@media(hover:hover)]:hover:bg-white/[0.12]"
            >
              Contact Dhairya
            </button>
          </div>

          <dl className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
            <div className="min-w-0">
              <dt className="text-xs text-[#9ea5b4]">Followers reached</dt>
              <dd className="text-2xl font-bold text-white font-space tabular-nums mt-1">
                1B+
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="text-xs text-[#9ea5b4]">D'Verse pillars</dt>
              <dd className="text-2xl font-bold text-white font-space tabular-nums mt-1">
                5
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="text-xs text-[#9ea5b4]">Focus</dt>
              <dd className="text-2xl font-bold text-[#7cc0ff] font-space mt-1">
                3D &amp; AI
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
