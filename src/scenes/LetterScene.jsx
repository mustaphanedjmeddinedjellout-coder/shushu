import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import SceneOverlay from '../components/SceneOverlay';
import Letter from '../components/Letter';
import GlowButton from '../components/GlowButton';

/**
 * Scene 5 — the moon opens into a glowing circle,
 * and inside it, a letter writes itself.
 */
export default function LetterScene({
  setStarPose,
  setMoonPose,
  setSkyIntensity,
  advance,
}) {
  const [letterDone, setLetterDone] = useState(false);

  useEffect(() => {
    // the moon fills the middle of the sky and opens up;
    // the star keeps watch from a corner
    setMoonPose({ xf: 0.5, yf: 0.45, scale: 1.12, glow: 1, visible: true });
    setStarPose({ xf: 0.86, yf: 0.08, scale: 0.55, glow: 0.7, visible: true });
    setSkyIntensity(0.6);
  }, [setStarPose, setMoonPose, setSkyIntensity]);

  return (
    <SceneOverlay>
      <div className="absolute inset-0 flex items-center justify-center px-5">
        {/* the moon, opened — a circle blooming into a page of light */}
        <motion.div
          initial={{ scale: 0.12, opacity: 0, borderRadius: '50%' }}
          animate={{ scale: 1, opacity: 1, borderRadius: '30px' }}
          transition={{ delay: 0.7, type: 'spring', stiffness: 42, damping: 15, mass: 1.1 }}
          className="pointer-events-auto relative w-[min(88vw,430px)] overflow-hidden border border-moonglow/25 bg-slate-950/60 shadow-[0_0_90px_rgba(255,247,214,0.28),inset_0_1px_0_rgba(255,247,214,0.15)] backdrop-blur-xl"
        >
          {/* moonlight pooling inside the page */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% -10%, rgba(255,247,214,0.14), transparent 60%)',
            }}
            aria-hidden="true"
          />
          <Letter onDone={() => setLetterDone(true)} />
        </motion.div>
      </div>

      {letterDone && (
        <div className="absolute inset-x-0 bottom-[max(2.5rem,env(safe-area-inset-bottom))] flex justify-center">
          <GlowButton delay={0.8} onClick={advance}>
            <Heart size={16} strokeWidth={1.75} className="text-blush" fill="#FF8FB8" />
            There's something I need to ask you
          </GlowButton>
        </div>
      )}
    </SceneOverlay>
  );
}
