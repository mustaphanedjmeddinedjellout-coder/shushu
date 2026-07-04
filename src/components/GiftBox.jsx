import { motion, useReducedMotion } from 'framer-motion';

/**
 * A little glass gift box with a golden ribbon, floating gently.
 * When `open`, the lid springs away and the glow blooms — the confetti
 * is fired by the scene so it can fill the whole sky.
 */
export default function GiftBox({ open = false, onTap }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="relative"
      animate={!open && !reduceMotion ? { y: [0, -7, 0] } : { y: 0 }}
      transition={{ duration: 3.4, repeat: !open && !reduceMotion ? Infinity : 0, ease: 'easeInOut' }}
    >
      {/* pulsing halo under the box */}
      <motion.div
        className="absolute -inset-8 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255,209,102,0.28) 0%, rgba(255,143,184,0.1) 50%, transparent 70%)',
          filter: 'blur(10px)',
        }}
        animate={{ opacity: open ? 1 : [0.5, 0.9, 0.5], scale: open ? 1.5 : 1 }}
        transition={
          open
            ? { duration: 0.8, ease: 'easeOut' }
            : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
        }
      />

      <button
        type="button"
        onClick={onTap}
        disabled={open}
        aria-label="Open your gift"
        className="relative block focus:outline-none focus-visible:ring-2 focus-visible:ring-starglow/60 rounded-2xl"
      >
        <div className="relative h-20 w-24">
          {/* lid */}
          <motion.div
            className="absolute -left-1 top-0 z-10 h-6 w-[104px] rounded-lg border border-white/20 backdrop-blur-sm"
            style={{
              background:
                'linear-gradient(to bottom, rgba(192,132,252,0.35), rgba(255,143,184,0.25))',
              boxShadow: '0 0 20px rgba(192,132,252,0.25)',
            }}
            animate={
              open
                ? { y: -74, rotate: -16, opacity: 0 }
                : { y: 0, rotate: 0, opacity: 1 }
            }
            transition={{ type: 'spring', stiffness: 60, damping: 12 }}
          >
            {/* bow */}
            <div className="absolute -top-3 left-1/2 flex -translate-x-1/2 gap-[2px]">
              <div className="h-3.5 w-3.5 rotate-45 rounded-[4px] bg-starglow/80 shadow-[0_0_10px_rgba(255,209,102,0.7)]" />
              <div className="h-3.5 w-3.5 rotate-45 rounded-[4px] bg-starglow/80 shadow-[0_0_10px_rgba(255,209,102,0.7)]" />
            </div>
            {/* ribbon across the lid */}
            <div className="absolute left-1/2 top-0 h-full w-3 -translate-x-1/2 bg-starglow/70" />
          </motion.div>

          {/* body */}
          <motion.div
            className="absolute bottom-0 left-0 h-[58px] w-24 rounded-b-xl rounded-t-sm border border-white/15 backdrop-blur-sm"
            style={{
              background:
                'linear-gradient(to bottom, rgba(192,132,252,0.22), rgba(255,143,184,0.16))',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12), 0 8px 28px rgba(2,6,23,0.6)',
            }}
            animate={open ? { opacity: 0.5, scale: 0.96 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* vertical ribbon */}
            <div className="absolute left-1/2 top-0 h-full w-3 -translate-x-1/2 bg-starglow/60" />
          </motion.div>

          {/* light escaping when opened */}
          <motion.div
            className="absolute bottom-2 left-1/2 h-24 w-16 -translate-x-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(ellipse at bottom, rgba(255,247,214,0.85), rgba(255,209,102,0.3) 55%, transparent 75%)',
              filter: 'blur(8px)',
              transformOrigin: 'bottom',
            }}
            initial={{ opacity: 0, scaleY: 0.2 }}
            animate={open ? { opacity: 1, scaleY: 1.4 } : { opacity: 0, scaleY: 0.2 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
        </div>
      </button>
    </motion.div>
  );
}
