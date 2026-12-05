import { Suspense, useEffect, useState, useRef, useCallback } from 'react';
import { Scene3D } from './components/Scene3D';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/sections/HeroSection';
import { DFilmsSection } from './components/sections/DFilmsSection';
import { DAISection } from './components/sections/DAISection';
import { DGamesSection } from './components/sections/DGamesSection';
import { WebBoardSection } from './components/sections/WebBoardSection';
import { DQuestSection } from './components/sections/DQuestSection';

function ScrollReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : true
  );

  useEffect(() => {
    if (visible) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-3 motion-reduce:opacity-100 motion-reduce:translate-y-0'
      }`}
    >
      {children}
    </div>
  );
}

function MouseGlowEffect() {
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((e: MouseEvent) => {
    if (glowRef.current) {
      glowRef.current.style.background = `radial-gradient(520px circle at ${e.clientX}px ${e.clientY}px, rgba(124, 192, 255, 0.045), transparent 62%)`;
    }
  }, []);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [handleMove]);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none"
    />
  );
}

export function App() {
  return (
    <div className="relative">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <MouseGlowEffect />

      <Suspense fallback={null}>
        <Scene3D />
      </Suspense>

      <Navigation />

      <main id="main-content" className="relative z-10">
        <HeroSection />

        <ScrollReveal>
          <DFilmsSection />
        </ScrollReveal>

        <ScrollReveal>
          <DAISection />
        </ScrollReveal>

        <ScrollReveal>
          <DGamesSection />
        </ScrollReveal>

        <ScrollReveal>
          <WebBoardSection />
        </ScrollReveal>

        <ScrollReveal>
          <DQuestSection />
        </ScrollReveal>
      </main>

      <div
        aria-hidden="true"
        className="fixed bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#07080c] to-transparent z-[2] pointer-events-none"
      />
    </div>
  );
}
