import { motion, useReducedMotion } from 'framer-motion';

/**
 * The look of the star — him. A warm core, four-point flare and a
 * golden aura that breathes. Pure presentation; positioning lives
 * in <Star /> so this can also shine inside the finale's orbit.
 *
 * `glow` 0..1 — how brightly he's shining right now.
 */
export default function StarVisual({ size = 120, glow = 0.5, twinkle = true }) {
  const reduceMotion = useReducedMotion();
  const animateTwinkle = twinkle && !reduceMotion;

  const flare = (rotate, length, opacity) => (
    <div
      className="absolute left-1/2 top-1/2"
      style={{
        width: 1.6,
        height: length,
        transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
        background:
          'linear-gradient(to bottom, transparent, rgba(255,255,255,0.95), transparent)',
        opacity,
      }}
    />
  );

  return (
    <div
      className="relative"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {/* golden aura */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255,209,102,0.5) 0%, rgba(255,209,102,0.14) 42%, transparent 68%)',
          filter: 'blur(4px)',
        }}
        animate={
          animateTwinkle
            ? {
                opacity: [0.35 + glow * 0.45, 0.6 + glow * 0.4, 0.35 + glow * 0.45],
                scale: [1, 1.14, 1],
              }
            : { opacity: 0.45 + glow * 0.5, scale: 1 }
        }
        transition={{ duration: 3.6, repeat: animateTwinkle ? Infinity : 0, ease: 'easeInOut' }}
      />

      {/* soft white bloom right around the core */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: size * 0.34,
          height: size * 0.34,
          background:
            'radial-gradient(circle, rgba(255,255,255,0.75), rgba(255,247,214,0.2) 55%, transparent 75%)',
          filter: 'blur(2px)',
          opacity: 0.5 + glow * 0.5,
        }}
      />

      {/* four-point flare */}
      <motion.div
        className="absolute inset-0"
        animate={
          animateTwinkle
            ? { opacity: [0.55 + glow * 0.35, 0.9, 0.55 + glow * 0.35] }
            : { opacity: 0.6 + glow * 0.4 }
        }
        transition={{ duration: 3.6, repeat: animateTwinkle ? Infinity : 0, ease: 'easeInOut' }}
      >
        {flare(0, size * 0.72, 0.9)}
        {flare(90, size * 0.72, 0.9)}
        {flare(45, size * 0.38, 0.35)}
        {flare(135, size * 0.38, 0.35)}
      </motion.div>

      {/* the core */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
        style={{
          width: size * 0.085,
          height: size * 0.085,
          boxShadow: `0 0 ${6 + glow * 10}px rgba(255,255,255,0.95), 0 0 ${
            16 + glow * 26
          }px rgba(255,209,102,${0.5 + glow * 0.4})`,
        }}
      />
    </div>
  );
}
