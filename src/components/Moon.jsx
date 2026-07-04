import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import MoonVisual from './MoonVisual';
import useViewport from '../hooks/useViewport';

/**
 * The moon, positioned in the sky.
 *
 * `pose` = { xf, yf, scale, glow, visible } (fractions of the viewport).
 * When `tappable`, she becomes a real button — with ripples that bloom
 * outward when touched.
 */
export default function Moon({ pose, tappable = false, pulsing = false, onTap }) {
  const { w, h } = useViewport();
  const [ripples, setRipples] = useState([]);

  const size = Math.min(w * 0.55, h * 0.42, 270);

  const handleTap = () => {
    if (!tappable) return;
    // three soft rings blooming from the touch
    const id = Date.now();
    setRipples((r) => [...r, id, id + 1, id + 2]);
    setTimeout(() => setRipples([]), 2000);
    onTap?.();
  };

  return (
    <motion.div
      className="fixed left-0 top-0 z-10"
      initial={false}
      animate={{
        x: pose.xf * w - size / 2,
        y: pose.yf * h - size / 2,
        scale: pose.scale,
        opacity: pose.visible ? 1 : 0,
      }}
      transition={{
        type: 'spring',
        stiffness: 22,
        damping: 16,
        mass: 1.4,
        opacity: { duration: 1.6, ease: 'easeInOut' },
      }}
      style={{ pointerEvents: tappable ? 'auto' : 'none' }}
    >
      {/* tap ripples */}
      <AnimatePresence>
        {ripples.map((id, i) => (
          <motion.div
            key={id}
            className="absolute inset-0 rounded-full border border-moonglow/60"
            initial={{ scale: 0.95, opacity: 0.7 }}
            animate={{ scale: 2 + i * 0.35, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, delay: i * 0.16, ease: 'easeOut' }}
          />
        ))}
      </AnimatePresence>

      {tappable ? (
        <motion.button
          type="button"
          onClick={handleTap}
          whileTap={{ scale: 0.96 }}
          className="block cursor-pointer rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-moonglow/40"
          aria-label="Tap the moon"
        >
          <MoonVisual size={size} glow={pose.glow} pulsing={pulsing} />
        </motion.button>
      ) : (
        <MoonVisual size={size} glow={pose.glow} pulsing={pulsing} />
      )}
    </motion.div>
  );
}
