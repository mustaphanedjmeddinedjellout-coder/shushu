import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import SceneOverlay from '../components/SceneOverlay';
import RevealText from '../components/RevealText';
import GlowButton from '../components/GlowButton';
import FloatingHearts from '../components/FloatingHearts';

/**
 * Scene 4 — the moon waits, gently pulsing. One tap, and the star
 * finally crosses the sky to reach her.
 */
export default function MoonTapScene({
  moonTapped,
  setStarPose,
  setMoonPose,
  setSkyIntensity,
  advance,
}) {
  useEffect(() => {
    // she takes the center of the sky; he waits below, a little shy
    setMoonPose({ xf: 0.5, yf: 0.4, scale: 1.02, glow: 0.7, visible: true });
    setStarPose({ xf: 0.18, yf: 0.74, scale: 0.85, glow: 0.6, visible: true });
    setSkyIntensity(0.6);
  }, [setStarPose, setMoonPose, setSkyIntensity]);

  useEffect(() => {
    if (!moonTapped) return;
    // the tap: she glows, he flies to her, the whole sky brightens
    setMoonPose({ xf: 0.5, yf: 0.4, scale: 1.05, glow: 1, visible: true });
    setStarPose({ xf: 0.36, yf: 0.29, scale: 0.95, glow: 1, visible: true });
    setSkyIntensity(0.92);
  }, [moonTapped, setStarPose, setMoonPose, setSkyIntensity]);

  return (
    <SceneOverlay>
      {/* instruction — fades away the moment she's touched */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={
          moonTapped
            ? { opacity: 0, y: -8 }
            : { opacity: [0.65, 1, 0.65], y: 0 }
        }
        transition={
          moonTapped
            ? { duration: 0.6 }
            : { opacity: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }, y: { delay: 1.1, duration: 1 } }
        }
        className="absolute inset-x-0 top-[15%] text-center font-display text-lg italic text-moonglow/90 text-glow"
      >
        Tap the moon.
      </motion.p>

      {moonTapped && (
        <>
          <FloatingHearts xf={0.5} yf={0.42} count={14} />
          <div className="absolute inset-x-0 top-[68%] flex flex-col items-center gap-8 px-9 text-center">
            <RevealText
              delay={1.9}
              className="font-display text-[21px] leading-relaxed text-white/95 text-glow"
            >
              I'll never stop finding
              <br />
              my way back to you.
            </RevealText>
            <GlowButton delay={4.4} onClick={advance} aria-label="Open the letter">
              <Mail size={16} strokeWidth={1.75} className="text-moonglow" />
              There's a letter for you
            </GlowButton>
          </div>
        </>
      )}
    </SceneOverlay>
  );
}
