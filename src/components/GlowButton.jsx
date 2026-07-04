import { motion } from 'framer-motion';

/**
 * The one button style of the whole story: a soft glass pill with a
 * faint golden halo. Appears with a gentle spring, squishes on tap.
 */
export default function GlowButton({ children, onClick, delay = 0, className = '', ...rest }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 18, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, type: 'spring', stiffness: 70, damping: 15 }}
      whileTap={{ scale: 0.94 }}
      className={`pointer-events-auto inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-7 py-3 font-sans text-sm font-medium tracking-wide text-white/90 shadow-[0_0_36px_rgba(255,209,102,0.14),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md transition-colors duration-300 active:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-moonglow/60 ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
