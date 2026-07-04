import { motion } from 'framer-motion';
import StarVisual from './StarVisual';
import useViewport from '../hooks/useViewport';

const SIZE = 120;

/**
 * The hero star, drifting across the whole story.
 *
 * `pose` = { xf, yf, scale, glow, visible } — position as fractions of
 * the viewport. Movement is transform-only (x/y springs), so the drift
 * stays buttery on phones.
 */
export default function Star({ pose }) {
  const { w, h } = useViewport();

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-20"
      initial={false}
      animate={{
        x: pose.xf * w - SIZE / 2,
        y: pose.yf * h - SIZE / 2,
        scale: pose.scale,
        opacity: pose.visible ? 1 : 0,
      }}
      transition={{
        type: 'spring',
        stiffness: 20,
        damping: 16,
        mass: 1.4,
        opacity: { duration: 1.4, ease: 'easeInOut' },
      }}
    >
      <StarVisual size={SIZE} glow={pose.glow} />
    </motion.div>
  );
}
