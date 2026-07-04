import { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import AnimatedSky from './components/AnimatedSky';
import Constellations from './components/Constellations';
import Moon from './components/Moon';
import Star from './components/Star';
import IntroScene from './scenes/IntroScene';
import JourneyScene from './scenes/JourneyScene';
import ApologyScene from './scenes/ApologyScene';
import MoonTapScene from './scenes/MoonTapScene';
import LetterScene from './scenes/LetterScene';
import ProposalScene from './scenes/ProposalScene';
import FinaleScene from './scenes/FinaleScene';

/**
 * One night. Six scenes. A star, a moon, and everything he wanted to say.
 *
 * The star and the moon are persistent — they drift between poses as the
 * story moves, so it always feels like one continuous sky rather than pages.
 */
const SCENE_ORDER = ['intro', 'journey', 'apology', 'moonTap', 'letter', 'proposal', 'finale'];

// dev shortcut: ?scene=finale — also a way to replay a favorite part ✨
const initialScene = (() => {
  const requested = new URLSearchParams(window.location.search).get('scene');
  return SCENE_ORDER.includes(requested) ? requested : 'intro';
})();

export default function App() {
  const [scene, setScene] = useState(initialScene);
  const [moonTapped, setMoonTapped] = useState(false);

  // celestial poses: positions as fractions of the viewport
  const [starPose, setStarPose] = useState({
    xf: 0.5,
    yf: 0.4,
    scale: 0.8,
    glow: 0.4,
    visible: true,
  });
  const [moonPose, setMoonPose] = useState({
    xf: 0.5,
    yf: 1.3, // waiting just below the horizon
    scale: 1,
    glow: 0.5,
    visible: false,
  });
  const [skyIntensity, setSkyIntensity] = useState(0.03);

  const advance = useCallback(() => {
    setScene((s) => {
      const i = SCENE_ORDER.indexOf(s);
      return SCENE_ORDER[Math.min(i + 1, SCENE_ORDER.length - 1)];
    });
  }, []);

  const sceneProps = { setStarPose, setMoonPose, setSkyIntensity, advance };

  return (
    <main className="relative h-[100dvh] w-full select-none overflow-hidden font-sans">
      <h1 className="sr-only">For my moon — a small story from your star</h1>

      <AnimatedSky intensity={skyIntensity} />
      <Constellations visible={scene === 'journey'} />

      <Moon
        pose={moonPose}
        tappable={scene === 'moonTap' && !moonTapped}
        pulsing={scene === 'moonTap' && !moonTapped}
        onTap={() => setMoonTapped(true)}
      />
      <Star pose={starPose} />

      <AnimatePresence>
        {scene === 'intro' && <IntroScene key="intro" {...sceneProps} />}
        {scene === 'journey' && <JourneyScene key="journey" {...sceneProps} />}
        {scene === 'apology' && <ApologyScene key="apology" {...sceneProps} />}
        {scene === 'moonTap' && (
          <MoonTapScene key="moonTap" moonTapped={moonTapped} {...sceneProps} />
        )}
        {scene === 'letter' && <LetterScene key="letter" {...sceneProps} />}
        {scene === 'proposal' && <ProposalScene key="proposal" {...sceneProps} />}
        {scene === 'finale' && <FinaleScene key="finale" {...sceneProps} />}
      </AnimatePresence>
    </main>
  );
}
