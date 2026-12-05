import { Suspense, useState } from 'react';
import { Scene3D } from './components/Scene3D';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/sections/HeroSection';
import { DFilmsSection } from './components/sections/DFilmsSection';
import { DAISection } from './components/sections/DAISection';
import { DGamesSection } from './components/sections/DGamesSection';
import { WebBoardSection } from './components/sections/WebBoardSection';
import { DQuestSection } from './components/sections/DQuestSection';

export function App() {
  const [motionPaused, setMotionPaused] = useState(false);

  return (
    <div className="relative min-h-[100dvh]">
      <Suspense fallback={null}>
        <Scene3D paused={motionPaused} />
      </Suspense>

      <Navigation
        motionPaused={motionPaused}
        onToggleMotion={() => setMotionPaused((prev) => !prev)}
      />

      <main id="main-content" className="relative z-10">
        <HeroSection />
        <DFilmsSection />
        <DAISection />
        <DGamesSection />
        <WebBoardSection />
        <DQuestSection />
      </main>
    </div>
  );
}
