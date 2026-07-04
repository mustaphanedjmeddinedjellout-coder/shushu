import { motion } from 'framer-motion';

/**
 * The quiet sign-off at the very bottom of the night.
 */
export default function Footer({ delay = 0 }) {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay, duration: 1.6 }}
      className="pointer-events-none text-center font-sans text-[11px] leading-relaxed tracking-wide text-white/40"
    >
      <p>
        Made with React, coffee ☕,
        <br />
        late-night debugging, and lots of love.
      </p>
      <p className="mt-2 text-white/25">psst — open the console.</p>
    </motion.footer>
  );
}
