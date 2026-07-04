import { motion } from 'framer-motion';

/**
 * Full-screen stage for a scene's text and buttons.
 * Pointer-events off by default so the sky underneath stays touchable;
 * interactive children opt back in.
 */
export default function SceneOverlay({ children, className = '', ...rest }) {
  return (
    <motion.div
      className={`pointer-events-none fixed inset-0 z-30 ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
