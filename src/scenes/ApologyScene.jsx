import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Star as StarIcon } from 'lucide-react';
import SceneOverlay from '../components/SceneOverlay';

const LINES = [
  'I know I was late.',
  'I know I disappointed you.',
  'I wish I had brought your gift sooner.',
  "I can't change that.",
  'But I wanted to create something...',
  '...with my own hands.',
  "Something I hoped you'd smile at.",
];

const FIRST_LINE_AT = 1500;
const LINE_HOLD = 3100;

/**
 * Scene 3 — the apology. The star speaks, one sentence at a time.
 * Each line breathes; a tap anywhere moves gently to the next.
 */
export default function ApologyScene({
  setStarPose,
  setMoonPose,
  setSkyIntensity,
  advance,
}) {
  const [index, setIndex] = useState(-1); // -1: just the star, gathering courage
  const advanced = useRef(false);

  useEffect(() => {
    // both of them watch from the top corners while he speaks
    setStarPose({ xf: 0.16, yf: 0.12, scale: 0.7, glow: 0.75, visible: true });
    setMoonPose({ xf: 0.84, yf: 0.13, scale: 0.5, glow: 0.6, visible: true });
    setSkyIntensity(0.55);
  }, [setStarPose, setMoonPose, setSkyIntensity]);

  // lines advance on their own — no rush, though
  useEffect(() => {
    if (index >= LINES.length) {
      if (!advanced.current) {
        advanced.current = true;
        const t = setTimeout(advance, 900);
        return () => clearTimeout(t);
      }
      return undefined;
    }
    const t = setTimeout(
      () => setIndex((i) => i + 1),
      index === -1 ? FIRST_LINE_AT : LINE_HOLD
    );
    return () => clearTimeout(t);
  }, [index, advance]);

  const nudge = () => setIndex((i) => Math.min(i + 1, LINES.length));

  return (
    <SceneOverlay>
      {/* tap anywhere to hear the next line sooner */}
      <div
        className="pointer-events-auto absolute inset-0"
        onClick={nudge}
        aria-hidden="true"
      />

      <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col items-center gap-9 px-9 text-center">
        <motion.div
          animate={{ scale: [1, 1.18, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        >
          <StarIcon
            size={22}
            fill="#FFD166"
            color="#FFD166"
            style={{ filter: 'drop-shadow(0 0 10px rgba(255,209,102,0.8))' }}
          />
        </motion.div>

        <div className="flex min-h-[7rem] items-center justify-center" aria-live="polite">
          <AnimatePresence mode="wait">
            {index >= 0 && index < LINES.length && (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -12, filter: 'blur(8px)' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[22px] leading-relaxed text-white/95 text-glow"
              >
                {LINES[index]}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* quiet progress — seven small breaths */}
        <div className="flex gap-2" aria-hidden="true">
          {LINES.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 w-1.5 rounded-full transition-all duration-700 ${
                i <= index ? 'bg-starglow/80 shadow-[0_0_6px_rgba(255,209,102,0.8)]' : 'bg-white/15'
              }`}
            />
          ))}
        </div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: index >= 0 ? 0.35 : 0 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-x-0 bottom-[max(3rem,env(safe-area-inset-bottom))] text-center font-sans text-xs tracking-widest text-white"
      >
        tap anywhere
      </motion.p>
    </SceneOverlay>
  );
}
