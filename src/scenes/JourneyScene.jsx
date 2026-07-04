import { useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import SceneOverlay from '../components/SceneOverlay';
import RevealText from '../components/RevealText';

/**
 * Scene 2 — the sky lifts, the star travels, constellations connect
 * themselves... and then the moon rises.
 */
export default function JourneyScene({
  setStarPose,
  setMoonPose,
  setSkyIntensity,
  advance,
}) {
  useEffect(() => {
    // the camera starts climbing: sky wakes, star drifts
    setSkyIntensity(0.35);
    setStarPose({ xf: 0.3, yf: 0.3, scale: 0.95, glow: 0.55, visible: true });

    const timers = [
      // the star keeps traveling across the night
      setTimeout(() => {
        setStarPose({ xf: 0.6, yf: 0.2, scale: 1, glow: 0.6, visible: true });
        setSkyIntensity(0.5);
      }, 2400),
      // ...and then, the moon rises
      setTimeout(() => {
        setMoonPose({ xf: 0.5, yf: 0.35, scale: 1, glow: 0.75, visible: true });
      }, 4600),
      // the star burns brighter the moment he sees her
      setTimeout(() => {
        setStarPose({ xf: 0.62, yf: 0.17, scale: 1.08, glow: 1, visible: true });
        setSkyIntensity(0.75);
      }, 6600),
    ];
    return () => timers.forEach(clearTimeout);
  }, [setStarPose, setMoonPose, setSkyIntensity]);

  return (
    <SceneOverlay>
      <div className="absolute inset-x-0 top-[60%] flex flex-col items-center gap-3 px-9 text-center">
        <RevealText
          delay={7.6}
          className="font-display text-xl leading-snug text-white/95 text-glow"
        >
          Some stars shine...
        </RevealText>
        <RevealText
          delay={9.4}
          className="font-display text-xl italic leading-relaxed text-moonglow/90 text-glow"
        >
          but only because they have
          <br />a moon worth shining for.
        </RevealText>
      </div>

      <div className="absolute inset-x-0 bottom-[max(3.5rem,env(safe-area-inset-bottom))] flex justify-center">
        <motion.button
          type="button"
          onClick={advance}
          aria-label="Continue the story"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: [14, 0] }}
          transition={{ delay: 11.4, type: 'spring', stiffness: 70, damping: 15 }}
          whileTap={{ scale: 0.92 }}
          className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 shadow-[0_0_28px_rgba(255,247,214,0.12)] backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-moonglow/60"
        >
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={20} strokeWidth={1.75} />
          </motion.span>
        </motion.button>
      </div>
    </SceneOverlay>
  );
}
