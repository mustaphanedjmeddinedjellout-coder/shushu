import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { rand, pick } from '../utils/random';

const HEART_COLORS = ['#FF8FB8', '#C084FC', '#FFF7D6'];

/**
 * Little hearts and glowing motes drifting up around a point in the sky
 * (fractions of the viewport). Used when the star finally reaches her.
 */
export default function FloatingHearts({ xf = 0.5, yf = 0.4, count = 12 }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        // scatter around the center point
        left: xf * 100 + rand(-24, 24),
        top: yf * 100 + rand(-10, 18),
        size: rand(9, 18),
        rise: rand(70, 150),
        drift: rand(-24, 24),
        duration: rand(4.5, 7.5),
        delay: rand(0, 4),
        color: pick(HEART_COLORS),
        isHeart: i % 3 !== 2, // every third one is just a glowing mote
      })),
    [xf, yf, count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-[15]" aria-hidden="true">
      {items.map((it) => (
        <motion.div
          key={it.id}
          className="absolute"
          style={{ left: `${it.left}%`, top: `${it.top}%` }}
          initial={{ opacity: 0, y: 12, x: 0, scale: 0.6 }}
          animate={{
            opacity: [0, 0.85, 0],
            y: [12, -it.rise],
            x: [0, it.drift],
            scale: [0.6, 1, 0.85],
          }}
          transition={{
            duration: it.duration,
            delay: it.delay,
            repeat: Infinity,
            repeatDelay: rand(0.5, 2),
            ease: 'easeOut',
          }}
        >
          {it.isHeart ? (
            <Heart
              size={it.size}
              fill={it.color}
              color={it.color}
              style={{ filter: `drop-shadow(0 0 6px ${it.color})`, opacity: 0.9 }}
            />
          ) : (
            <div
              className="rounded-full"
              style={{
                width: it.size * 0.4,
                height: it.size * 0.4,
                background: it.color,
                boxShadow: `0 0 10px ${it.color}`,
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
