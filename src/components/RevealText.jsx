import { motion } from 'framer-motion';

/**
 * A line of the story arriving out of the dark: fade + lift + unblur.
 */
export default function RevealText({ children, delay = 0, className = '', as = 'p' }) {
  const Tag = motion[as] ?? motion.p;
  return (
    <Tag
      initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ delay, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Tag>
  );
}
