import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Star } from 'lucide-react';
import { rand, pick } from '../utils/random';

const PALETTE = ['#FFD166', '#FF8FB8', '#C084FC', '#FFF7D6'];

/**
 * A soft burst of star-confetti from a point (fractions of the viewport).
 * Plays once; pieces sail up, tumble, and fade like sparks settling.
 */
export default function StarConfetti({ xf = 0.5, yf = 0.75, count = 42 }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = rand(-Math.PI, 0) + rand(-0.3, 0.3); // mostly upward
        const power = rand(70, 240);
        return {
          id: i,
          dx: Math.cos(angle) * power,
          dy: Math.sin(angle) * power,
          fall: rand(120, 260),
          rotate: rand(-540, 540),
          size: rand(8, 17),
          duration: rand(2, 3.2),
          delay: rand(0, 0.25),
          color: pick(PALETTE),
          kind: i % 5 === 4 ? 'heart' : i % 5 === 3 ? 'sparkle' : i % 5 === 2 ? 'dot' : 'star',
        };
      }),
    [count]
  );

  const icon = (p) => {
    const style = { filter: `drop-shadow(0 0 6px ${p.color})` };
    if (p.kind === 'heart')
      return <Heart size={p.size} fill={p.color} color={p.color} style={style} />;
    if (p.kind === 'sparkle') return <Sparkles size={p.size} color={p.color} style={style} />;
    if (p.kind === 'dot')
      return (
        <div
          className="rounded-full"
          style={{
            width: p.size * 0.45,
            height: p.size * 0.45,
            background: p.color,
            boxShadow: `0 0 8px ${p.color}`,
          }}
        />
      );
    return <Star size={p.size} fill={p.color} color={p.color} style={style} />;
  };

  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{ left: `${xf * 100}%`, top: `${yf * 100}%` }}
          initial={{ x: 0, y: 0, opacity: 0, scale: 0.4, rotate: 0 }}
          animate={{
            x: [0, p.dx * 0.7, p.dx],
            y: [0, p.dy, p.dy + p.fall],
            opacity: [0, 1, 1, 0],
            scale: [0.4, 1, 0.9],
            rotate: p.rotate,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeOut',
            times: [0, 0.4, 1],
            opacity: { times: [0, 0.1, 0.7, 1], duration: p.duration, delay: p.delay },
          }}
        >
          {icon(p)}
        </motion.div>
      ))}
    </div>
  );
}
