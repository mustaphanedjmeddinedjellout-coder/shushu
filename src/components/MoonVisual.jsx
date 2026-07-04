import { motion, useReducedMotion } from 'framer-motion';

/**
 * The look of the moon — her. Warm ivory light, soft craters,
 * a halo that breathes. Pure presentation, reused by the positioned
 * <Moon /> and by the finale's little cosmos.
 *
 * `glow` 0..1 — how brightly she's lighting the sky.
 */
export default function MoonVisual({ size = 240, glow = 0.6, pulsing = false }) {
  const reduceMotion = useReducedMotion();

  const crater = (leftPct, topPct, sizePct, alpha) => (
    <div
      className="absolute rounded-full"
      style={{
        left: `${leftPct}%`,
        top: `${topPct}%`,
        width: `${sizePct}%`,
        height: `${sizePct}%`,
        background: `radial-gradient(circle at 35% 35%, rgba(133,110,60,${alpha}), rgba(133,110,60,${
          alpha * 0.35
        }) 55%, transparent 75%)`,
        filter: 'blur(1px)',
      }}
    />
  );

  return (
    <motion.div
      className="relative"
      style={{ width: size, height: size }}
      animate={
        pulsing && !reduceMotion
          ? { scale: [1, 1.035, 1] }
          : { scale: 1 }
      }
      transition={{ duration: 2.6, repeat: pulsing && !reduceMotion ? Infinity : 0, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      {/* wide halo */}
      <motion.div
        className="absolute rounded-full"
        style={{
          inset: '-45%',
          background:
            'radial-gradient(circle, rgba(255,247,214,0.5) 0%, rgba(255,247,214,0.12) 45%, transparent 70%)',
          filter: 'blur(10px)',
        }}
        animate={{ opacity: 0.25 + glow * 0.65, scale: reduceMotion ? 1 : [1, 1.06, 1] }}
        transition={{
          opacity: { duration: 1.6, ease: 'easeInOut' },
          scale: { duration: 5.5, repeat: reduceMotion ? 0 : Infinity, ease: 'easeInOut' },
        }}
      />

      {/* tight rim light */}
      <motion.div
        className="absolute rounded-full"
        style={{
          inset: '-10%',
          background:
            'radial-gradient(circle, rgba(255,247,214,0.55) 30%, rgba(255,247,214,0.18) 60%, transparent 75%)',
          filter: 'blur(6px)',
        }}
        animate={{ opacity: 0.35 + glow * 0.6 }}
        transition={{ duration: 1.6, ease: 'easeInOut' }}
      />

      {/* body */}
      <div
        className="absolute inset-0 overflow-hidden rounded-full"
        style={{
          background:
            'radial-gradient(circle at 38% 32%, #FFFEF8 0%, #FFF7D6 45%, #F4E7BC 76%, #E6D3A2 100%)',
          boxShadow:
            'inset -16px -14px 42px rgba(148,120,60,0.32), inset 4px 6px 20px rgba(255,255,255,0.6)',
        }}
      >
        {/* seas & craters, barely there */}
        {crater(56, 20, 20, 0.13)}
        {crater(26, 44, 13, 0.11)}
        {crater(60, 56, 26, 0.1)}
        {crater(38, 68, 10, 0.12)}
        {crater(16, 24, 9, 0.09)}
        {crater(74, 40, 9, 0.1)}
      </div>
    </motion.div>
  );
}
